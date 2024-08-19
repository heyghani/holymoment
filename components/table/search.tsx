'use client';
// import modules
import React from 'react';
import dayjs from 'dayjs';
import { Box, Grid, TextField, InputAdornment, IconButton, Button, Tooltip } from '@mui/material';
import { Clear } from '@mui/icons-material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { MagnifyingGlass } from '@phosphor-icons/react';

// import context
import { StoreContext } from '@/contexts/context';

// import interfaces
import { TableFilterProps } from './Table.types';
import { useAppDispatch } from '@/store';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/rootReducer';
import { updateFilter } from '@/store/slices/filterSlice';
import { updatePagination } from '@/store/slices/paginationSlice';

const inputStyles = {
  fontSize: '1rem',
  fontFamily: 'inherit',
  fontWeight: '500',
  padding: '8.5px 15px',
  '&::placeholder': {
    color: '#8D8D8D',
    fontWeight: '500',
    opacity: '1'
  },
  '&[type=number]': {
    MozAppearance: 'textfield'
  },
  '&::-webkit-outer-spin-button': {
    WebkitAppearance: 'none',
    margin: 0
  },
  '&::-webkit-inner-spin-button': {
    WebkitAppearance: 'none',
    margin: 0
  },
  '::-webkit-calendar-picker-indicator': {
    filter: 'invert(63%) sepia(81%) saturate(3944%) hue-rotate(166deg) brightness(108%) contrast(110%)'
  }
};

const inputPropsStyles = {
  borderRadius: '12px',
  '& .MuiOutlinedInput-root': {
    fontSize: '16px',
    fontFamily: 'inherit',
    fontWeight: '500',
    borderRadius: '12px',
    '&.MuiInputBase-root': {
      paddingLeft: '0.75rem',
      paddingRight: '2.5rem'
    }
  },
  '.MuiInputAdornment-positionEnd .MuiSvgIcon-root': {
    width: '1rem',
    height: '1rem'
  }
};

const TableSearch: React.FC<TableFilterProps> = ({ placeholder }) => {
  const dispatch = useAppDispatch();
  const { pagination, filter } = useSelector((state: RootState) => state);
  const [search, setSearch] = React.useState<boolean>(false);
  const [query, setQuery] = React.useState<string>('');
  const [date, setDate] = React.useState<{ start_date: string | null; end_date: string | null }>({
    start_date: null,
    end_date: null
  });

  const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  const handleSearch = React.useCallback(() => {
    dispatch(
      updateFilter({
        ...filter,
        query: query.trim(),
        start_date: date.start_date || '',
        end_date: date.end_date || ''
      })
    );
    dispatch(
      updatePagination({
        ...pagination,
        currentPage: 1
      })
    );
  }, [query, date, dispatch, filter, pagination]);

  React.useEffect(() => {
    if (search) {
      dispatch(
        updateFilter({
          ...filter,
          query: query.trim(),
          start_date: date.start_date || '',
          end_date: date.end_date || ''
        })
      );
      dispatch(
        updatePagination({
          ...pagination,
          currentPage: 1
        })
      );

      setSearch(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      //   handleSearch();
      setSearch(true);
    }
  };

  const handleClearQuery = () => {
    setQuery('');
    //   handleSearch();
    setSearch(true);
  };

  const renderDatePicker = (label: string, dateKey: 'start_date' | 'end_date') => {
    const handleClearDate = () => {
      setDate(prevDate => ({ ...prevDate, [dateKey]: '' }));
      //   handleSearch();
      setSearch(true);
    };
    return (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          format="DD MMMM YYYY"
          onChange={(e: any) => {
            if (e) {
              const selectedDate = dayjs(e);
              setDate(prevDate => {
                if (dateKey === 'start_date') {
                  return {
                    ...prevDate,
                    start_date: selectedDate.format('YYYY-MM-DD'),
                    end_date:
                      prevDate.end_date && selectedDate.isAfter(dayjs(prevDate.end_date))
                        ? selectedDate.format('YYYY-MM-DD')
                        : prevDate.end_date
                  };
                } else {
                  return {
                    ...prevDate,
                    end_date: selectedDate.format('YYYY-MM-DD'),
                    start_date:
                      prevDate.start_date && selectedDate.isBefore(dayjs(prevDate.start_date))
                        ? selectedDate.format('YYYY-MM-DD')
                        : prevDate.start_date
                  };
                }
              });
            }
          }}
          slotProps={{
            textField: {
              fullWidth: true,
              placeholder: label,
              inputProps: {
                sx: inputStyles
              },
              InputProps: {
                sx: inputPropsStyles
              },
              InputLabelProps: {
                shrink: false,
                sx: {
                  mt: 0.5,
                  fontSize: '16px',
                  fontFamily: 'inherit',
                  fontWeight: '500',
                  color: '#536580'
                }
              },
              FormHelperTextProps: {
                sx: { mt: 1, ml: 0, fontSize: '12px' }
              },
              sx: {
                button: { marginRight: '0' }
              }
            },
            desktopPaper: {
              sx: {
                '& .MuiPickersDay-root': {
                  '&.Mui-selected': {
                    color: '#FFF'
                  }
                },
                '& .MuiPickersDay-root:hover': {
                  background: '#00000014',
                  color: '#536580'
                },
                '& .MuiPickersYear-yearButton': {
                  fontSize: '14px',
                  '&.Mui-selected': {
                    color: '#FFF'
                  }
                }
              }
            },
            field: {
              onClear: handleClearDate,
              clearable: true
            }
          }}
          value={date[dateKey] ? dayjs(date[dateKey], 'YYYY-MM-DD') : null}
        />
      </LocalizationProvider>
    );
  };

  return (
    <Box sx={{ width: '100%', mt: 3 }}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={5}>
          <TextField
            type="text"
            onKeyDown={handleKeyPress}
            placeholder={placeholder}
            value={query}
            onChange={handleQueryChange}
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MagnifyingGlass size={24} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  {query && (
                    <IconButton onClick={handleClearQuery} size="small">
                      <Clear />
                    </IconButton>
                  )}
                </InputAdornment>
              ),
              sx: { borderRadius: '12px' }
            }}
            inputProps={{
              sx: {
                padding: '8.5px',
                fontSize: '16px',
                fontFamily: 'inherit',
                fontWeight: '400',
                color: 'white',
                '&::placeholder': {
                  color: '#8D8D8D',
                  fontWeight: '500',
                  opacity: '1'
                }
              }
            }}
          />
        </Grid>
        <Grid item xs={2.5}>
          {renderDatePicker('Start Date', 'start_date')}
        </Grid>
        <Grid item xs={2.5}>
          {renderDatePicker('End Date', 'end_date')}
        </Grid>
        <Grid item xs={2}>
          <Box>
            <Button
              color="primary"
              variant="contained"
              onClick={handleSearch}
              sx={{ borderRadius: '12px', textTransform: 'capitalize', fontSize: '16px' }}
              fullWidth
            >
              Search
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TableSearch;
