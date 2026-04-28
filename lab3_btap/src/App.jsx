import React from 'react';
import Bai1 from './components/bai1';
import Bai2 from './components/bai2';
import Bai3 from './components/bai3';
import Bai4 from './components/bai4';
import Bai5 from './components/bai5';
import Bai6 from './components/bai6';
import Bai7, { Bai7ThemedComponent } from './components/bai7';

function App() {
  return (
    <div>
      <h2>bai1</h2>
      <Bai1 />
      <h2>bai2</h2>
      <Bai2 />
      <h2>bai3</h2>
      <Bai3 />
      <h2>bai4</h2>
      <Bai4 />
      <h2>bai5</h2>
      <Bai5 />
      <h2>bai6</h2>
      <Bai6 />
      <h2>bai7</h2>
      <Bai7>
        <Bai7ThemedComponent />
      </Bai7>
    </div>
  );
}

export default App;