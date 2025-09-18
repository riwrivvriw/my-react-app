import { useRef, useState, useEffect } from 'react';

export default function Bmi() {
  const wi = useRef(null);
  const hi = useRef(null);
  const [bmi, setBmi] = useState(null); // Initialize as null to indicate no calculation yet

  function calculateBmi() {
    const weight = parseFloat(wi.current.value);
    const height = parseFloat(hi.current.value) / 100; // Convert cm to meters

    // Input validation
    if (isNaN(weight) || isNaN(height) || height === 0) {
      setBmi(null); // Reset BMI if inputs are invalid
      return;
    }

    const bmiValue = weight / (height * height);
    setBmi(bmiValue);
  }

  function getBmiText(bmi) {
    if (bmi === null) return null; // No message if BMI is not calculated
    if (bmi < 18.5) {
      return (
        <>
          <h1>Underweight</h1>
          <img
            src="https://i.guim.co.uk/img/media/ae4637c5bdca3e3c7f0f86a741f43ecbe897852e/0_132_3545_2127/master/3545.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=fa7442eb6602af03e57f71f33207e0c4"
            alt="Underweight"
          />
        </>
      );
    }
    if (bmi >= 18.5 && bmi < 25) return <h1>Normal</h1>;
    if (bmi >= 25 && bmi < 30) return <h1>Overweight</h1>;
    if (bmi >= 30) return <h1>Obese</h1>;
    return null;
  }

  function Clock() {
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
      const timer = setInterval(() => {
        setTime(new Date().toLocaleTimeString());
      }, 1000);
      return () => clearInterval(timer); // Cleanup on unmount
    }, []);

    return (
      <>
        <h1>{time}</h1>
        <input type="text" disabled value="Current time" />
      </>
    );
  }

  return (
    <>
      <div>
        Weight: <input ref={wi} type="number" /> kg.<br />
        Height: <input ref={hi} type="number" /> cm.<br />
        <button onClick={calculateBmi}>Submit</button>
      </div>
      <div>
        {bmi !== null && !isNaN(bmi) ? (
          <p>BMI: {bmi.toFixed(2)}</p>
        ) : (
          <p>Please enter valid weight and height.</p>
        )}
        {getBmiText(bmi)}
        <Clock />
      </div>
    </>
  );
}