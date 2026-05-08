function Form({ children, onSubmit }) {
  
  return <form onSubmit={onSubmit}>{children}</form>;
}

Form.Input = function Input({
  type = "text",
  value,
  onChange,
}) {
  return (
    <input type={type} value={value} onChange={onChange}/>
  );
};

Form.Button = function Button({ children, type = "submit" }) {
  return <button type={type}>{children}</button>;
};

export default Form;