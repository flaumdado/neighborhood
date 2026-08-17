// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * Neighborhood Relic NFT — MVP Wave 0 (testnet-first)
 *
 * - Owner settles houses + allowlist
 * - Allowlist mint WITHOUT $NBR
 * - Per-house supply cap + max per wallet
 * - tokensOfOwner() for inventory UI
 */
interface IERC721Receiver {
    function onERC721Received(address, address, uint256, bytes calldata) external returns (bytes4);
}

contract RelicNFT {
    error NotOwner();
    error HouseMissing();
    error HouseNotMintable();
    error HouseNotAttested();
    error NotAllowlisted();
    error SoldOut();
    error WalletCap();
    error ZeroAddress();
    error InvalidToken();

    event Transfer(address indexed from, address indexed to, uint256 indexed tokenId);
    event Approval(address indexed owner, address indexed approved, uint256 indexed tokenId);
    event ApprovalForAll(address indexed owner, address indexed operator, bool approved);
    event HouseUpdated(bytes32 indexed houseId, bool keyed, bool mintOpen, uint32 supplyCap, uint32 maxPerWallet);
    event HouseAttested(bytes32 indexed houseId, bytes32 contentHash, uint8 ronteStatus);
    event AllowlistUpdated(address indexed account, bool allowed);
    event RelicMinted(address indexed to, uint256 indexed tokenId, bytes32 indexed houseId, uint8 rarity);

    string public name;
    string public symbol;
    address public owner;
    uint256 public totalSupply;
    string public baseURI;

    mapping(uint256 => address) private _owners;
    mapping(address => uint256) private _balances;
    mapping(uint256 => address) private _tokenApprovals;
    mapping(address => mapping(address => bool)) private _operatorApprovals;
    mapping(address => uint256[]) private _ownedTokens;
    mapping(uint256 => uint256) private _ownedTokensIndex;

    struct House {
        bool exists;
        bool keyed;
        bool mintOpen;
        bytes32 contentHash;
        uint8 ronteStatus; // 0 none, 1 pending, 2 attested
        uint32 supplyCap;
        uint32 minted;
        uint32 maxPerWallet;
    }

    mapping(bytes32 => House) public houses;
    mapping(bytes32 => mapping(address => uint32)) public mintedPerWallet;
    mapping(uint256 => bytes32) public tokenHouse;
    mapping(uint256 => uint8) public tokenRarity;
    mapping(address => bool) public allowlist;

    modifier onlyOwner() {
        if (msg.sender != owner) revert NotOwner();
        _;
    }

    constructor(string memory name_, string memory symbol_, string memory baseURI_) {
        name = name_;
        symbol = symbol_;
        baseURI = baseURI_;
        owner = msg.sender;
    }

    function transferOwnership(address newOwner) external onlyOwner {
        if (newOwner == address(0)) revert ZeroAddress();
        owner = newOwner;
    }

    function setBaseURI(string calldata uri) external onlyOwner {
        baseURI = uri;
    }

    function setAllowlist(address account, bool allowed) external onlyOwner {
        allowlist[account] = allowed;
        emit AllowlistUpdated(account, allowed);
    }

    function setAllowlistBatch(address[] calldata accounts, bool allowed) external onlyOwner {
        for (uint256 i; i < accounts.length; ++i) {
            allowlist[accounts[i]] = allowed;
            emit AllowlistUpdated(accounts[i], allowed);
        }
    }

    function upsertHouse(
        bytes32 houseId,
        bool keyed,
        bool mintOpen,
        uint32 supplyCap,
        uint32 maxPerWallet
    ) external onlyOwner {
        House storage h = houses[houseId];
        h.exists = true;
        h.keyed = keyed;
        h.mintOpen = mintOpen;
        h.supplyCap = supplyCap;
        h.maxPerWallet = maxPerWallet;
        emit HouseUpdated(houseId, keyed, mintOpen, supplyCap, maxPerWallet);
    }

    function attestHouse(bytes32 houseId, bytes32 contentHash) external onlyOwner {
        if (contentHash == bytes32(0)) revert HouseNotAttested();
        House storage h = houses[houseId];
        if (!h.exists) revert HouseMissing();
        h.contentHash = contentHash;
        h.ronteStatus = 2;
        emit HouseAttested(houseId, contentHash, 2);
    }

    function mintWave0(bytes32 houseId, uint8 rarity) external {
        if (!allowlist[msg.sender]) revert NotAllowlisted();
        House storage h = houses[houseId];
        if (!h.exists) revert HouseMissing();
        if (!h.keyed || !h.mintOpen) revert HouseNotMintable();
        if (h.ronteStatus != 2 || h.contentHash == bytes32(0)) revert HouseNotAttested();
        if (h.minted >= h.supplyCap) revert SoldOut();
        if (mintedPerWallet[houseId][msg.sender] >= h.maxPerWallet) revert WalletCap();

        h.minted += 1;
        mintedPerWallet[houseId][msg.sender] += 1;

        uint256 tokenId = ++totalSupply;
        _mint(msg.sender, tokenId);
        tokenHouse[tokenId] = houseId;
        tokenRarity[tokenId] = rarity;
        emit RelicMinted(msg.sender, tokenId, houseId, rarity);
    }

    function tokensOfOwner(address account) external view returns (uint256[] memory) {
        return _ownedTokens[account];
    }

    function tokenURI(uint256 tokenId) public view returns (string memory) {
        if (_owners[tokenId] == address(0)) revert InvalidToken();
        return string(abi.encodePacked(baseURI, _toString(tokenId)));
    }

    function balanceOf(address account) public view returns (uint256) {
        if (account == address(0)) revert ZeroAddress();
        return _balances[account];
    }

    function ownerOf(uint256 tokenId) public view returns (address) {
        address o = _owners[tokenId];
        if (o == address(0)) revert InvalidToken();
        return o;
    }

    function approve(address to, uint256 tokenId) public {
        address o = ownerOf(tokenId);
        require(msg.sender == o || _operatorApprovals[o][msg.sender], "not approved");
        _tokenApprovals[tokenId] = to;
        emit Approval(o, to, tokenId);
    }

    function getApproved(uint256 tokenId) public view returns (address) {
        if (_owners[tokenId] == address(0)) revert InvalidToken();
        return _tokenApprovals[tokenId];
    }

    function setApprovalForAll(address operator, bool approved) public {
        _operatorApprovals[msg.sender][operator] = approved;
        emit ApprovalForAll(msg.sender, operator, approved);
    }

    function isApprovedForAll(address account, address operator) public view returns (bool) {
        return _operatorApprovals[account][operator];
    }

    function transferFrom(address from, address to, uint256 tokenId) public {
        _transfer(from, to, tokenId);
    }

    function safeTransferFrom(address from, address to, uint256 tokenId) public {
        safeTransferFrom(from, to, tokenId, "");
    }

    function safeTransferFrom(address from, address to, uint256 tokenId, bytes memory data) public {
        _transfer(from, to, tokenId);
        if (to.code.length > 0) {
            require(
                IERC721Receiver(to).onERC721Received(msg.sender, from, tokenId, data)
                    == IERC721Receiver.onERC721Received.selector,
                "unsafe"
            );
        }
    }

    function _mint(address to, uint256 tokenId) internal {
        if (to == address(0)) revert ZeroAddress();
        _balances[to] += 1;
        _owners[tokenId] = to;
        _ownedTokensIndex[tokenId] = _ownedTokens[to].length;
        _ownedTokens[to].push(tokenId);
        emit Transfer(address(0), to, tokenId);
    }

    function _transfer(address from, address to, uint256 tokenId) internal {
        if (to == address(0)) revert ZeroAddress();
        address o = ownerOf(tokenId);
        require(o == from, "wrong owner");
        require(
            msg.sender == from || _tokenApprovals[tokenId] == msg.sender || _operatorApprovals[from][msg.sender],
            "not approved"
        );
        delete _tokenApprovals[tokenId];
        _removeTokenFromOwnerEnumeration(from, tokenId);
        _balances[from] -= 1;
        _balances[to] += 1;
        _owners[tokenId] = to;
        _ownedTokensIndex[tokenId] = _ownedTokens[to].length;
        _ownedTokens[to].push(tokenId);
        emit Transfer(from, to, tokenId);
    }

    function _removeTokenFromOwnerEnumeration(address from, uint256 tokenId) private {
        uint256 lastIndex = _ownedTokens[from].length - 1;
        uint256 index = _ownedTokensIndex[tokenId];
        if (index != lastIndex) {
            uint256 lastTokenId = _ownedTokens[from][lastIndex];
            _ownedTokens[from][index] = lastTokenId;
            _ownedTokensIndex[lastTokenId] = index;
        }
        _ownedTokens[from].pop();
        delete _ownedTokensIndex[tokenId];
    }

    function _toString(uint256 value) internal pure returns (string memory) {
        if (value == 0) return "0";
        uint256 temp = value;
        uint256 digits;
        while (temp != 0) {
            digits++;
            temp /= 10;
        }
        bytes memory buffer = new bytes(digits);
        while (value != 0) {
            digits -= 1;
            buffer[digits] = bytes1(uint8(48 + uint256(value % 10)));
            value /= 10;
        }
        return string(buffer);
    }
}
