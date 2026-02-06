import React from "react";

// StudentCard is the main component (must start with capital letter).
// It receives  props from the parent component and uses that data to display
// specific student information like name, major, and bio. 
function StudentCard(props) {
  // Destructuring: Here we pull out pieces of data from the props, so we can
  // use variables like name instead of props.name.
  const { name, major, year, bio, imageUrl } = props;
  // Here showBio holds the current true or false value.
  // setShowBio is the function that we use to update the value.
  // React.useState(false); makes sure that the bio is hidden by default.
  const [showBio, setShowBio] = React.useState(false);
  
  // An arrow function that switches the state of setShowBio
  // It flips the state to the opposite by using "!".
  const toggleBio = () => {
    setShowBio(!showBio);
  };

  // Below we set up the styling of the div box.
  return (
    <div style={{
      maxWidth: '350px',
      padding: '20px',
      border: '1px solid #ccc',
      borderRadius: '12px',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center',
      margin: '20px auto',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
    }}>
      <img
        src={imageUrl}
        alt={name + "'s profile"}
        style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', marginBottom: '12px' }}
      />
      <h2 style={{ margin: '0', fontSize: '22px' }}>{name}</h2>
      <p style={{ margin: '4px 0', fontSize: '16px' }}>{major} – {year}</p>
      {/* This runs the toggleBio function when clicked, and the button text changes  */}
      <button onClick={toggleBio} style={{
        marginTop: '12px',
        padding: '8px 16px',
        fontSize: '14px',
        borderRadius: '6px',
        border: 'none',
        cursor: 'pointer',
        backgroundColor: '#007BFF',
        color: 'white'
      }}>
        {/* If showBio is true, do the first statement, if false do the second one  */}
        {showBio ? 'Hide Bio' : 'Show Bio'}
      </button>
      {/* If showBio is true, the bio paragraph is rendered. If false, it does nothing  */}
      {showBio && <p style={{ marginTop: '16px', fontSize: '14px' }}>{bio}</p>}
    </div>
  );
}
// This makes the component available for import
export default StudentCard;