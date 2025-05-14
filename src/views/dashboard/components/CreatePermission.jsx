const CreatePermissionModal = ({ open, onClose, onCreatePermission, permissions }) => {
  const [permissionName, setPermissionName] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState([]);

  const handlePermissionToggle = (id) => {
    setSelectedPermissions((prevPermissions) =>
      prevPermissions.includes(id)
        ? prevPermissions.filter((permId) => permId !== id)
        : [...prevPermissions, id]
    );
  };

  const handleCreatePermission = () => {
    onCreatePermission(permissionName, selectedPermissions);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, bgcolor: 'background.paper', boxShadow: 24, p: 4 }}>
        <TextField fullWidth label="Permission Name" value={permissionName} onChange={(e) => setPermissionName(e.target.value)} />
        <Box mt={2}>
          {permissions.map((permission) => (
            <FormControlLabel
              key={permission.id}
              control={<Checkbox checked={selectedPermissions.includes(permission.id)} onChange={() => handlePermissionToggle(permission.id)} />}
              label={permission.name}
            />
          ))}
        </Box>
        <Button onClick={handleCreatePermission} variant="contained" sx={{ mt: 2 }}>Create</Button>
      </Box>
    </Modal>
  );
};
