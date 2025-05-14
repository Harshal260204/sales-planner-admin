import { CheckBox, CheckBoxOutlineBlank } from '@mui/icons-material';
import { Autocomplete, Box, Checkbox, createFilterOptions, Menu, TextField } from '@mui/material';
import { useCallback } from 'react';

const SelectCompaniesDialog = ({
  open,
  handleChange,
  selectedCompany,
  companyData,
  handleClose,
}) => {
  const filter = createFilterOptions();

  const renderOption = useCallback(
    (props, option, state) => {
      const isSelectAll = option.value === 'select-all';
      console.log('isSelectAll : ', isSelectAll);

      return (
        <li {...props}>
          <Checkbox
            checked={isSelectAll ? selectedCompany.length === companyData.length : state.selected}
            icon={<CheckBoxOutlineBlank fontSize="small" />}
            checkedIcon={<CheckBox fontSize="small" />}
          />
          {option.label}
        </li>
      );
    },
    [selectedCompany],
  );

  return (
    <Menu
      id="comapny-menu"
      anchorEl={open}
      keepMounted
      open={Boolean(open)}
      onClose={handleClose}
      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
      sx={{
        '& .MuiMenu-paper': {
          border: '1px solid #DDDDDD',
          width: '400px',
          height: '500px',
        },
      }}
    >
      <Box mt={1} py={1} px={2}>
        <Autocomplete
          multiple
          size="small"
          limitTags={2}
          options={[{ label: 'Select All', value: 'select-all' }, ...companyData]}
          value={selectedCompany}
          disableCloseOnSelect
          getOptionLabel={(option) => option.label}
          onChange={handleChange}
          renderOption={renderOption}
          renderInput={(params) => <TextField {...params} placeholder="Select companies..." />}
          filterOptions={(options, state) => filter(options, state)}
        />
      </Box>
    </Menu>

    // <DialogActions>
    //   <Button
    //     onClick={handleClose}
    //     sx={{
    //       background: '#626ae7 !important',
    //       color: '#fff',
    //       padding: '4px 16px',
    //       marginLeft: '12px',
    //     }}
    //     variant="contained"
    //   >
    //     Close
    //   </Button>

    //   <Button
    //     sx={{
    //       background: '#626ae7 !important',
    //       color: '#fff',
    //       padding: '4px 16px',
    //       marginLeft: '12px',
    //     }}
    //     variant="contained"
    //   >
    //     Download
    //   </Button>
    // </DialogActions>
  );
};

export default SelectCompaniesDialog;
