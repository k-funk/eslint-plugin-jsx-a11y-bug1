import React from 'react';

function App() {
  return (
    <div>
      <h1>Test Component</h1>
      {/* testing alt-text */}
      <img src="/foo" />
      <table>
        <tbody>
          <tr>
            <td onMouseDown={() => console.log('mouse down')}>Mouse down</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default App;
