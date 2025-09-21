const Button = ({ onClick, children }: {
  onClick: () => void;
  children: React.ReactNode;

}) => (
  <button onClick={onClick} style={{ margin: '5px', padding: '10px', cursor: 'pointer' }}>
    {children}
  </button>
);

const Input = ({ value, onChange }: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => (
  <input
    type="text"
    value={value}
    onChange={onChange}
    style={{ margin: '5px', padding: '10px', width: '200px' }}
  />
);

const TextArea = ({ value, onChange }: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}) => (
  <textarea
    value={value}
    onChange={onChange}
    style={{ margin: '5px', padding: '10px', width: '200px', height: '100px' }}
  />
);



export {
  Button,
  Input,
  TextArea,
}