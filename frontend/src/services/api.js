import api from '../api/axios.js';

async function call(promise) {
  try {
    const { data } = await promise;
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message);
  }
}

export const getServices = () => call(api.get('/services'));
export const getService = (id) => call(api.get(`/services/${id}`));

export const signup = ({ name, email, password }) =>
  call(api.post('/auth/signup', { name, email, password }));

export const login = ({ email, password }) =>
  call(api.post('/auth/login', { email, password }));

export const createBooking = ({ service_id, booking_date, booking_time }) =>
  call(api.post('/bookings', { service_id, booking_date, booking_time }));

export const getMyBookings = () => call(api.get('/bookings'));

export const rescheduleBooking = (id, { booking_date, booking_time }) =>
  call(api.put(`/bookings/${id}`, { booking_date, booking_time }));

export const cancelBooking = (id) =>
  call(api.put(`/bookings/${id}`, { status: 'cancelled' }));

export const deleteBooking = (id) => call(api.delete(`/bookings/${id}`));

export const getAllBookingsAdmin = () => call(api.get('/admin/bookings'));
export const updateBookingStatusAdmin = (id, status) =>
  call(api.put(`/admin/bookings/${id}`, { status }));

export const createService = (service) => call(api.post('/services', service));
export const updateService = (id, service) => call(api.put(`/services/${id}`, service));
export const deleteService = (id) => call(api.delete(`/services/${id}`));
