

function Buttons() {

    const styles = {
    backgroundColor:'hsl(200, 100%, 50%)', /* Blue */ 
    border: '1px solid whitesmoke',
    borderRadius: '5px',
    color: 'white',
    padding: '15px 32px',
    textAlign: 'center',
    textDecoration: ' none',
    display: 'inlineBlock',
    fontSize: '16px',
    margin: '4px 2px',
    cursor: 'pointer',
    };
    
    return (<button style={styles}>Click Me!</button>);
}

export default Buttons;