import { Component } from 'react';

type Subject = {
  id: number;
  name: string;
};

type State = {
  subjects: Subject[];
};

export default class PTIT_CNTT03_IT104_Session16_Bai01 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      subjects: [
        { id: 1, name: 'Toán' },
        { id: 2, name: 'Lý' },
        { id: 3, name: 'Hóa' }
      ]
    };
  }

  render() {
    return (
      <div>
        <h3>Danh sách môn học</h3>
        <ul>
          {this.state.subjects.map(subj => (
            <li key={subj.id}>{subj.name}</li>
          ))}
        </ul>
      </div>
    );
  }
}
