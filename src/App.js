import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Ghazi Ben Ghanem",
        bio: "I am a passionate web developer and React enthusiast.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Software Engineer",
      },
      shows: false,
      interval: 0,
    };
  }

  // Lifecycle method: componentDidMount
  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ interval: this.state.interval + 1 });
    }, 1000); // update every second
  }

  // Clear timer when component unmounts
  componentWillUnmount() {
    clearInterval(this.timer);
  }

  // Toggle show state
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { Person, shows, interval } = this.state;
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div
            style={{
              border: "2px solid #ccc",
              borderRadius: "10px",
              display: "inline-block",
              padding: "20px",
            }}
          >
            <img
              src={Person.imgSrc}
              alt={Person.fullName}
              style={{ width: "150px", borderRadius: "50%" }}
            />
            <h2>{Person.fullName}</h2>
            <h4>{Person.profession}</h4>
            <p>{Person.bio}</p>
          </div>
        )}

        <div style={{ marginTop: "20px", fontSize: "18px" }}>
          Time since component mounted: {interval} second{interval !== 1 && "s"}
        </div>
      </div>
    );
  }
}

export default App;
