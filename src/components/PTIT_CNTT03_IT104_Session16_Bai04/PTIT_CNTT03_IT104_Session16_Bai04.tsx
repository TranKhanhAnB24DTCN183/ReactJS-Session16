import { Component } from 'react';

type ClickCounter = {
  count: number;
};
export default class PTIT_CNTT03_IT104_Session16_Bai04 extends Component<object, ClickCounter> {
  constructor(props: object) {
    super(props);
    this.state = {
      count: 0
    };
  }

  handleClick = () => {
    this.setState({ count: this.state.count + 1 });
  };
  render() {
    return (
      <div>
        <h3>Count : {this.state.count}</h3>
        <button onClick={this.handleClick}>Click me</button>
      </div>
    );
  }
}
