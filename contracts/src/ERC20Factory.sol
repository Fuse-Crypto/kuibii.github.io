// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @notice Fixed-supply ERC20. There is no owner and no way to mint more.
contract CustomToken is ERC20 {
    uint256 public constant INITIAL_SUPPLY = 1_000_000 * 10 ** 18;

    constructor(string memory name_, string memory symbol_, address recipient) ERC20(name_, symbol_) {
        _mint(recipient, INITIAL_SUPPLY);
    }
}

/// @notice Creates ERC20 tokens from a name and a symbol. The caller receives the full supply.
/// @dev No owner and no constructor arguments, so CREATE2 gives the same address on every chain.
contract ERC20Factory {
    event TokenCreated(address indexed token, address indexed creator, string name, string symbol);

    error EmptyName();
    error EmptySymbol();

    function createToken(string calldata name, string calldata symbol) external returns (address token) {
        if (bytes(name).length == 0) revert EmptyName();
        if (bytes(symbol).length == 0) revert EmptySymbol();

        // The recipient must be passed explicitly: inside the token's constructor,
        // msg.sender is this factory, not the user.
        token = address(new CustomToken(name, symbol, msg.sender));
        emit TokenCreated(token, msg.sender, name, symbol);
    }
}
