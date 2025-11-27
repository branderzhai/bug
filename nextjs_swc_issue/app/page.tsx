'use client';

import t from '@test/swc-repro';
export default function Home() {
  const testVeVMethod = () => {
    const mockData = {
      JVV: { editor: 'test-editor' }
    };

    const mockI = {
      shapes: {
        all: () => [
          { isSelected: () => true, ctV: 'Shape1' },
          { isSelected: () => false, ctV: 'Shape2' }
        ]
      }
    };

    const mockModel = {
      getShapes: function () {
        return [
          { setSelected: (selected: boolean) => console.log('Shape 1 selected:', selected) },
          { setSelected: (selected: boolean) => console.log('Shape 2 selected:', selected) }
        ];
      }
    };
    const manager = new t(mockModel);
    manager.veV(mockData, mockI);
  };


  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>SWC Double Minification Test</h1>

      <div style={{ border: '1px solid #ddd', padding: '1.5rem', marginBottom: '1rem', borderRadius: '4px', background: '#fff' }}>
        <h2>Test Package: @test/swc-repro</h2>
        <p>This page tests the SWC double minification issue.</p>
        <div style={{ marginBottom: '1rem' }}>
          <button onClick={testVeVMethod} style={buttonStyle}>
            Test veV() Method
          </button>
        </div>
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: '0.5rem 1rem',
  marginRight: '0.5rem',
  marginBottom: '0.5rem',
  background: '#007bff',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '0.875rem'
};
