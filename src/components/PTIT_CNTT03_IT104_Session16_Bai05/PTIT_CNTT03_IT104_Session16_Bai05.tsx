import { Component } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  age: number | string;
};

type State = {
  form: User;
  error: string;
  submitted: User | null;
};

export default class PTIT_CNTT03_IT104_Session16_Bai05 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      form: {
        id: '',
        name: '',
        email: '',
        age: ''
      },
      error: '',
      submitted: null
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    this.setState({
      form: { ...this.state.form, [name]: value }
    });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { id, name, email, age } = this.state.form;

    if (!id || !name || !email || age === '') {
      this.setState({ error: 'Vui lòng điền đầy đủ thông tin', submitted: null });
      return;
    }

    if (!email.includes('@')) {
      this.setState({ error: 'Email không hợp lệ', submitted: null });
      return;
    }
    if (Number(age) < 0) {
      this.setState({ error: 'Tuổi không được âm', submitted: null });
      return;
    }

    this.setState({
      error: '',
      submitted: { id, name, email, age: Number(age) }
    });
  };

  handleReset = () => {
    this.setState({
      form: { id: '', name: '', email: '', age: '' },
      error: '',
      submitted: null
    });
  };

  render() {
    const { form, error, submitted } = this.state;

    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          backgroundColor: '#f9f9f9'
        }}
      >
        <div>
          <form
            onSubmit={this.handleSubmit}
            style={{
              backgroundColor: '#fff',
              padding: '20px',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              width: '300px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              fontFamily: 'Arial, sans-serif'
            }}
          >
            <p
              style={{
                textAlign: 'center',
                fontWeight: 'bold',
                margin: '0 0 10px'
              }}
            >
              Nhập thông tin người dùng
            </p>

            <label>ID</label>
            <input name="id" type="text" value={form.id} placeholder="ID" onChange={this.handleChange} />

            <label>Tên người dùng</label>
            <input name="name" type="text" value={form.name} placeholder="Tên người dùng" onChange={this.handleChange} />

            <label>Email</label>
            <input name="email" value={form.email} placeholder="Email" onChange={this.handleChange} />

            <label>Tuổi</label>
            <input name="age" value={form.age} placeholder="Tuổi" onChange={this.handleChange} />

            {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}

            <button
              type="submit"
              style={{
                backgroundColor: 'blue',
                color: 'white',
                padding: '10px',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Submit
            </button>

            <button
              type="button"
              onClick={this.handleReset}
              style={{
                backgroundColor: 'gray',
                color: 'white',
                padding: '10px',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Xóa tất cả
            </button>
          </form>

          {submitted && (
            <div
              style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#58d31fff',
                color: '#fff',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
              }}
            >
              <h3
                style={{
                  textAlign: 'center',
                  marginBottom: '10px',
                  paddingBottom: '15px',
                  borderBottom: '2px solid #fff'
                }}
              >
                Thông tin đã nhập
              </h3>
              <p>ID: {submitted.id}</p>
              <p>Tên: {submitted.name}</p>
              <p>Email: {submitted.email}</p>
              <p>Tuổi: {submitted.age}</p>
            </div>
          )}
        </div>
      </div>
    );
  }
}
