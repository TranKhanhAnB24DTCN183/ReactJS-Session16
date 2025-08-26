import { Component } from 'react';

type Theme = {
  isDarkMode: boolean;
};

export default class PTIT_CNTT03_IT104_Session16_Bai06 extends Component<object, Theme> {
  constructor(props: object) {
    super(props);
    this.state = {
      isDarkMode: false
    };
  }
  handleClick = () => {
    return () => {
      this.setState({ isDarkMode: !this.state.isDarkMode });
    };
  };
  render() {
    return (
      <div style={this.state.isDarkMode ? { backgroundColor: 'black', color: 'white' } : { backgroundColor: 'white', color: 'black' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '99vh', justifyContent: 'center' }}>
          <h2>{this.state.isDarkMode ? 'Chế độ tối đang bật ☀️' : 'Chế độ sáng đang bật 🌙'}</h2>
          <button style={{ border: 'none', padding: '10px', backgroundColor: '#5dddd2ff', color: 'white' }} onClick={this.handleClick()}>
            Chuyển theme
          </button>
        </div>
      </div>
    );
  }
}
