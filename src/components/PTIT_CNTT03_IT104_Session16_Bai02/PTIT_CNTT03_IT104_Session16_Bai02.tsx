import { Component } from 'react';

type Login = {
  isLoggedIn: boolean;
};

export default class PTIT_CNTT03_IT104_Session16_Bai02 extends Component<object, Login> {
  constructor(props: object) {
    super(props);
    this.state = {
      isLoggedIn: false
    };
  }

  handleLogin = () => {
    this.setState({ isLoggedIn: !this.state.isLoggedIn });
  };

  render() {
    return (
      <div>
        <h3>{this.state.isLoggedIn ? 'Chào mừng bạn đã đăng nhập thành công ' : 'Vui lòng đăng nhập để tiếp tục'}</h3>
        <button onClick={this.handleLogin}>{this.state.isLoggedIn ? 'Đăng xuất' : 'Đăng nhập'}</button>
      </div>
    );
  }
}
