// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {Test} from "forge-std/Test.sol";
import {CustomToken, ERC20Factory} from "../src/ERC20Factory.sol";

contract ERC20FactoryTest is Test {
    ERC20Factory internal factory;
    address internal alice = makeAddr("alice");
    address internal bob = makeAddr("bob");

    function setUp() public {
        factory = new ERC20Factory();
    }

    function test_CreatorReceivesFullSupply() public {
        vm.prank(alice);
        CustomToken token = CustomToken(factory.createToken("Alice Coin", "ALC"));

        assertEq(token.name(), "Alice Coin");
        assertEq(token.symbol(), "ALC");
        assertEq(token.decimals(), 18);
        assertEq(token.totalSupply(), 1_000_000 ether);
        assertEq(token.balanceOf(alice), 1_000_000 ether);
        assertEq(token.balanceOf(address(factory)), 0);
    }

    function test_CreatorCanTransfer() public {
        vm.startPrank(alice);
        CustomToken token = CustomToken(factory.createToken("Alice Coin", "ALC"));
        assertTrue(token.transfer(bob, 5 ether));
        vm.stopPrank();

        assertEq(token.balanceOf(bob), 5 ether);
    }

    function test_SameNameAndSymbolCreatesSeparateTokens() public {
        vm.prank(alice);
        address first = factory.createToken("Coin", "COIN");
        vm.prank(bob);
        address second = factory.createToken("Coin", "COIN");

        assertNotEq(first, second);
        assertEq(CustomToken(first).balanceOf(bob), 0);
        assertEq(CustomToken(second).balanceOf(bob), 1_000_000 ether);
    }

    function test_EmitsTokenCreated() public {
        address expected = vm.computeCreateAddress(address(factory), vm.getNonce(address(factory)));
        vm.expectEmit(address(factory));
        emit ERC20Factory.TokenCreated(expected, alice, "Alice Coin", "ALC");
        vm.prank(alice);
        factory.createToken("Alice Coin", "ALC");
    }

    function test_RevertWhen_NameIsEmpty() public {
        vm.expectRevert(ERC20Factory.EmptyName.selector);
        factory.createToken("", "ALC");
    }

    function test_RevertWhen_SymbolIsEmpty() public {
        vm.expectRevert(ERC20Factory.EmptySymbol.selector);
        factory.createToken("Alice Coin", "");
    }
}
