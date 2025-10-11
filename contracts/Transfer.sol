// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title TransferableToken
 * @dev 一个具有转入转出功能的简单代币合约
 */
contract TransferableToken {
  string public name;
  string public symbol;
  uint8 public decimals;
  uint256 public totalSupply;

  mapping(address => uint256) public balanceOf;
  mapping(address => mapping(address => uint256)) public allowance;

  // 转账事件
  event Transfer(address indexed from, address indexed to, uint256 value);
  // 授权事件
  event Approval(address indexed owner, address indexed spender, uint256 value);

  constructor(string memory _name, string memory _symbol, uint8 _decimals, uint256 _initialSupply) {
    name = _name;
    symbol = _symbol;
    decimals = _decimals;
    totalSupply = _initialSupply * 10 ** _decimals;
    balanceOf[msg.sender] = totalSupply;

    emit Transfer(address(0), msg.sender, totalSupply);
  }

  /**
   * @dev 转账功能 - 转出
   * @param _to 接收地址
   * @param _value 转账金额
   * @return success 是否成功
   */
  function transfer(address _to, uint256 _value) public returns (bool success) {
    require(_to != address(0), "Cannot transfer to zero address");
    require(balanceOf[msg.sender] >= _value, "Insufficient balance");

    balanceOf[msg.sender] -= _value;
    balanceOf[_to] += _value;

    emit Transfer(msg.sender, _to, _value);
    return true;
  }

  /**
   * @dev 授权功能
   * @param _spender 被授权地址
   * @param _value 授权金额
   * @return success 是否成功
   */
  function approve(address _spender, uint256 _value) public returns (bool success) {
    require(_spender != address(0), "Cannot approve zero address");

    allowance[msg.sender][_spender] = _value;

    emit Approval(msg.sender, _spender, _value);
    return true;
  }

  /**
   * @dev 转账功能 - 从指定账户转出（需要预先授权）
   * @param _from 发送地址
   * @param _to 接收地址
   * @param _value 转账金额
   * @return success 是否成功
   */
  function transferFrom(address _from, address _to, uint256 _value) public returns (bool success) {
    require(_to != address(0), "Cannot transfer to zero address");
    require(balanceOf[_from] >= _value, "Insufficient balance");
    require(allowance[_from][msg.sender] >= _value, "Insufficient allowance");

    balanceOf[_from] -= _value;
    balanceOf[_to] += _value;
    allowance[_from][msg.sender] -= _value;

    emit Transfer(_from, _to, _value);
    return true;
  }
}
