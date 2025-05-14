const EditableTextField = (props) => {
    const { value, onEdit,editable } = props;
    return (
        <div
            className="editable-text-field"
            contentEditable={editable}
            onInput={(e) => onEdit(e.target.textContent)}
            suppressContentEditableWarning
            style={{ border:editable ? '1px solid black' : 'none', outline: 'none',maxWidth: '100%', width: '100%' }}
        >
            {value} 
        </div>
    );
};
export default EditableTextField