// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {
    uint256 private _count;

    event Increment(address indexed caller, uint256 newValue);
    event Decrement(address indexed caller, uint256 newValue);
    event Reset(address indexed caller);

    function current() external view returns (uint256) {
        return _count;
    }

    function increment() external {
        unchecked {
            _count += 1;
        }
        emit Increment(msg.sender, _count);
    }

    function decrement() external {
        require(_count > 0, "Counter: below zero");
        unchecked {
            _count -= 1;
        }
        emit Decrement(msg.sender, _count);
    }

    function reset() external {
        _count = 0;
        emit Reset(msg.sender);
    }
}



