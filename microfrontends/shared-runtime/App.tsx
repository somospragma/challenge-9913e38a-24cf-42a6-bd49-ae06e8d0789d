import React from 'react';
import ReactDOM from 'react-dom';
import Button from '../shared/components/Button';
import { apiService } from '../shared/services/apiService';

const App: React.FC = () => {
  const handleClick = async () => {
    const data = await apiService.fetchData();
    console.log(data);
  };

  return (
    <div>
      <h1>Micro-frontend con runtime compartido</h1>
      <Button onClick={handleClick} text="Fetch Data" />
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));