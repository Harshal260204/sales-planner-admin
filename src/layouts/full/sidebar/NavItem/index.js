import React from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { ListItemIcon, ListItem, List, styled, ListItemText, useTheme } from '@mui/material';

const NavItem = ({ item, level, pathDirect, onClick }) => {
  const Icon = item?.icon || null;
  const theme = useTheme();

  const ListItemStyled = styled(ListItem)(({ theme }) => ({
    width : "225px",
    whiteSpace: 'nowrap',
    marginBottom: theme.spacing(0.5),
    padding: theme.spacing(1, 1.25),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: level > 1 ? 'transparent' : 'inherit',
    color: theme.palette.text.secondary,
    paddingLeft: theme.spacing(1.25),
    transition: 'background-color 0.3s, color 0.3s',
    '&:hover': {
      backgroundColor: theme.palette.primary.light,
      color: theme.palette.primary.main,
      '& .MuiListItemIcon-root, & .MuiListItemText-primary': {
        color: theme.palette.primary.main, // Icon and text color on hover
      },
    },
    '&.Mui-selected': {
      color: theme.palette.common.black,
      backgroundColor: theme.palette.primary.main,
      '&:hover': {
        backgroundColor: theme.palette.primary.dark,
      },
      '& .MuiListItemIcon-root, & .MuiListItemText-primary': {
        color: theme.palette.common.black, // Icon and text color when selected
      },
    },
  }));

  return (
    <List component="li" disablePadding key={item.id}>
      <ListItemStyled
        button
        component={item.external ? 'a' : NavLink}
        to={item.external ? undefined : item.href}
        href={item.external ? item.href : undefined}
        disabled={item.disabled}
        selected={item?.selected || pathDirect === item.href}
        target={item.external ? '_blank' : ''}
        onClick={onClick}
      >
        {Icon && (
          <ListItemIcon sx={{ minWidth: theme.spacing(4.5), color: 'inherit' }}>
            <Icon stroke={1.5} size="1.3rem" />
          </ListItemIcon>
        )}
        <ListItemText primary={item.title} />
      </ListItemStyled>
    </List>
  );
};

NavItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    icon: PropTypes.elementType,
    title: PropTypes.string.isRequired,
    href: PropTypes.string,
    external: PropTypes.bool,
    disabled: PropTypes.bool,
  }).isRequired,
  level: PropTypes.number,
  pathDirect: PropTypes.string,
  onClick: PropTypes.func,
};

export default NavItem;
