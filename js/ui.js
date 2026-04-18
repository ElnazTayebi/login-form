const { useState } = require("react");

const [ state, setState] = useState(false);

if (localStorage !== null) {
    setState(true);
    

}