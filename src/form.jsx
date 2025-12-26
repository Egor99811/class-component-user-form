import { Box, TextField, InputLabel, Select, MenuItem, FormControl, Switch, FormControlLabel, Button } from "@mui/material";
import { Component } from "react";

export class Form extends Component {
    constructor(props) {
        super(props);
        this.state = {
            name: '',
            email: '',
            selectedCountry: '',
            selectedCity: '',
            phoneNumber: '',
            isIncludePhoneNumber: false,
            isLoading: true,
            countries: [],
        }
        this.controller = new AbortController();

        this.handleNameInput = this.handleNameInput.bind(this);
        this.handleEmailInput = this.handleEmailInput.bind(this);
        this.handleCountrySelector = this.handleCountrySelector.bind(this);
        this.handleCitySelector = this.handleCitySelector.bind(this);
        this.handleNumberSwitch = this.handleNumberSwitch.bind(this);
        this.handleNumberInput = this.handleNumberInput.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    componentDidMount() {
        fetch('https://countriesnow.space/api/v0.1/countries', { signal: this.controller.signal })
            .then(res => {
                if (!res.ok) 
                    throw new Error(res.status)
                
                return res.json()
            })
            .then(data => {
                const countries = data.data.map(country => {
                    const id = crypto.randomUUID();
                    return { id, name : country.country, cities: country.cities }
                });
                this.setState(state =>({ ...state, countries: countries, isLoading: false }))
            })
    }

    componentWillUnmount() {
        this.controller.abort();
    }

    handleNameInput (e) {
        this.setState(state => ({ ...state, name: e.target.value }))
    }

    handleEmailInput (e) {
        this.setState(state => ({ ...state, email: e.target.value }))
    }

    handleCountrySelector (e) {
        this.setState(state => ({ ...state, selectedCountry: e.target.value }))
    }

    handleCitySelector (e) {
        this.setState(state => ({ ...state, selectedCity: e.target.value }))
    }

    handleNumberSwitch () {
        this.setState(state => ({ ...state, isIncludePhoneNumber: !state.isIncludePhoneNumber }))
    }

    handleNumberInput (e) {
        this.setState(state => ({ ...state, phoneNumber: e.target.value }))
    }

    handleSubmit (e) {
        e.preventDefault();
        console.log(this.state)
    }

    render() {
        const { countries, isLoading, selectedCountry, selectedCity, isIncludePhoneNumber, phoneNumber } = this.state
        return (
            <Box 
                component="form"
                onSubmit={this.handleSubmit}
                sx={{ 
                    display: 'inline-flex', 
                    flexDirection: 'column',
                    gap: '10px', 
                    padding: '10px'
                }}>
                <TextField
                    required
                    onChange={this.handleNameInput}
                    id="name"
                    type="text"
                    label="Name"
                    placeholder="Введите имя"
                    variant="standard"

                />
                <TextField
                    required
                    onChange={this.handleEmailInput}
                    id="email"
                    type="email"
                    label="email"
                    placeholder="example@ya.ru"
                    variant="standard"
                />
                <FormControl variant="standard" >
                    <InputLabel id="select-country">Country</InputLabel>
                    <Select
                        required
                        labelId="select-country"
                        onChange={this.handleCountrySelector}
                        value={selectedCountry}
                        label="Country"
                        >
                        {
                            isLoading && <MenuItem disabled>Loading...</MenuItem>
                        }
                        {
                            countries?.map(country => (
                                <MenuItem key={country.id} value={country.id}>{country.name}</MenuItem>
                            ))
                        }
                    </Select>
                </FormControl>
                <FormControl variant="standard" >
                    <InputLabel id="select-city">City</InputLabel>
                    <Select
                        required
                        labelId="select-city"
                        value={selectedCity}
                        onChange={this.handleCitySelector}
                        label="City"
                        >
                        {
                            this.state.selectedCountry === '' && <MenuItem disabled>Choice country</MenuItem>
                        }
                        {
                            countries.find(country => country.id === this.state.selectedCountry)?.cities?.map(city => (
                                <MenuItem key={city} value={city}>{city}</MenuItem>
                            ))
                        }
                    </Select>
                </FormControl>
                <FormControlLabel control={<Switch checked={isIncludePhoneNumber} onChange={this.handleNumberSwitch}/>} label="include phone number" />
                <TextField
                    {...isIncludePhoneNumber ? {required: true} : {disabled: true}}     
                    value={phoneNumber}      
                    onChange={this.handleNumberInput}     
                    id="telephone"
                    type="number"
                    label="telephone"
                    placeholder="+7 (999) 999-99-99"
                    variant="standard"
                />
                <Button type="submit" variant="contained">submit</Button>
            </Box>
        );
    }
}