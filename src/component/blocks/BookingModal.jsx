import { useDispatch, useSelector } from 'react-redux';
import { closeBooking } from '../../store/bookingSlice';
import AppointmentModal from './AppointmentModal';

export default function BookingModal() {
  const dispatch = useDispatch();
  const { isOpen, serviceId, promo, priority } = useSelector((state) => state.booking);

  return (
    <AppointmentModal
      open={isOpen}
      serviceId={serviceId}
      promo={promo}
      priority={priority}
      onClose={() => dispatch(closeBooking())}
    />
  );
}
