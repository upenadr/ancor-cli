import React, { useState } from 'react';

function YourComponent({ operation }) {
  const [operation_Name, setOperation_Name] = useState([]);
  const [rightsData, setRightsData] = useState([]);

  const handleOperations = () => {
    // Logic to handle operations
  };

  const handleSelectChange = (name, index) => {
    const newRightsData = [...rightsData];
    newRightsData[index] = { ...newRightsData[index], operationName: name };
    setRightsData(newRightsData);
  };

  const handleRightsNameChange = (value, index) => {
    const newRightsData = [...rightsData];
    newRightsData[index] = { ...newRightsData[index], rightsName: value };
    setRightsData(newRightsData);
  };

  const handleRightsValueChange = (value, index) => {
    const newRightsData = [...rightsData];
    newRightsData[index] = { ...newRightsData[index], rightsValue: value };
    setRightsData(newRightsData);
  };
console.log(rightsData,"rightsdata")
  const handleDeleteOperation = (index) => {
    const newRightsData = [...rightsData];
    newRightsData.splice(index, 1);
    setRightsData(newRightsData);
  };

  const handleAddOperation = () => {
    setRightsData([...rightsData, { operationName: '', rightsName: '', rightsValue: '' }]);
  };

  return (
    <>
      {Array.from({ length: operation }).map((_, index) => (
        <div key={index}>
          <div className="operation-add-policy">
            <label style={{ paddingLeft: "42px" }}>
              Operation Name (*)
            </label>
            <label>Rights Name (*)</label>
            <label>Rights Value (*)</label>
          </div>

          <div className="input-add-policy">
            <div style={{ width: "27%", marginBottom: "10px" }}>
              <Select
                className="select-menu"
                size="small"
                style={{ width: "100%", zIndex: 1000000 }}
                onChange={(e) => handleSelectChange(e.target.value, index)}
                value={rightsData[index]?.operationName || ''}
              >
                {filteredArray?.length > 0 &&
                  filteredArray.map((name, idx) => (
                    <MenuItem
                      key={idx}
                      value={name}
                    >
                      {name}
                    </MenuItem>
                  ))}
              </Select>
            </div>
            <div className="addFields">
              <div>
                <input
                  className="input-new-user"
                  type="text"
                  value={rightsData[index]?.rightsName || ''}
                  required
                  onChange={(e) => handleRightsNameChange(e.target.value, index)}
                />
                <input
                  className="input-new-user"
                  type="text"
                  value={rightsData[index]?.rightsValue || ''}
                  required
                  onChange={(e) => handleRightsValueChange(e.target.value, index)}
                />
                <div className="div-icons-policy">
                  <span>
                    <i
                      className="fa fa-trash"
                      style={{ fontSize: "16px", cursor: "pointer", color: "red" }}
                      title="delete Operation"
                      onClick={() => handleDeleteOperation(index)}
                    ></i>
                  </span>
                  {index === rightsData.length - 1 && (
                    <span>
                      <i
                        className="fa fa-plus"
                        style={{ fontSize: "16px", cursor: "pointer" }}
                        title="add Operation"
                        onClick={handleAddOperation}
                      ></i>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export default YourComponent;
