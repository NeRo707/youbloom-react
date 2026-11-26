import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth.js';

const ACCEPTED_PHONE = '+254712345678';
const PHONE_FORMAT_REGEX = /^\+254\d{9}$/;

export function useLoginForm() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const [phone, setPhone] = useState('+254712345678');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setPhone(e.target.value);
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = phone.trim();

    if (!trimmed) {
      setErrorMessage('Phone number is required.');
      return;
    }

    if (!PHONE_FORMAT_REGEX.test(trimmed)) {
      setErrorMessage('Phone number must start with +254 followed by exactly 9 digits.');
      return;
    }

    if (trimmed !== ACCEPTED_PHONE) {
      setErrorMessage('Invalid phone number. Only +254712345678 is authorized.');
      return;
    }

    login(trimmed);
    navigate('/users', { replace: true });
  };

  return {
    phone,
    errorMessage,
    handleChange,
    handleSubmit,
    isAuthenticated,
  };
}
