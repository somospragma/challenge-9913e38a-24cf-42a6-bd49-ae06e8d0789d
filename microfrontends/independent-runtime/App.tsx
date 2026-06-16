import React from 'react';
import ReactDOM from 'react-dom';

const App: React.FC = () => {
  const handleClick = () => {
    console.log('Fetching data...');
  };

  return (
    <div>
      <h1>Micro-frontend con runtime no compartido</h1>
      <button onClick={handleClick}>Fetch Data</button>
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));