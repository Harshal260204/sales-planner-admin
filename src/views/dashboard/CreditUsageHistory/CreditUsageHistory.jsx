import { ArrowBack } from '@mui/icons-material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Button, IconButton } from '@mui/material';
import dayjs from 'dayjs';
import { MaterialReactTable } from 'material-react-table';
import { useEffect, useMemo, useState } from 'react';
import DashboardCard from 'src/components/shared/DashboardCard';
import { fetchCreditListAsync } from 'src/redux/services';

const CreditUsageHistory = () => {
    const [creditListData, setCreditList] = useState([]);
    const [selectedCreditHistory, setSelectedCreditHistory] = useState(null);
    const [showCreditHistory, setShowCreditHistory] = useState(false);

    const handleView = (booking) => {
        setSelectedCreditHistory(booking);
        setShowCreditHistory(true);
    };

    const close = () => {
        setShowCreditHistory(false);
        setSelectedCreditHistory(null);
    };

    const fetchData = async () => {
        const response = await fetchCreditListAsync();
        setCreditList(response)
    }

    useEffect(() => {
        fetchData();
    }, []);

    // Define columns for MaterialReactTable
    const columns = useMemo(() => [
        {
            accessorKey: 'id',
            header: 'ID',
            size: 50,
        },
        {
            accessorKey: 'company_name',
            header: 'User',
            size: 150,
        },
        {
            accessorKey: 'email',
            header: 'Email',
            size: 200,
        },
        {
            accessorKey: 'total_credit',
            header: 'Total Credits',
            size: 100,
        },
        {
            accessorKey: 'credits',
            header: 'Remaining Credits',
            size: 100,
        },
        {
            accessorKey: 'used_credit',
            header: 'Used Credits',
            size: 100,
        },
        {
            id: 'actions',
            header: 'Actions',
            size: 50, // Fit the icon content
            Cell: ({ row }) => (
                <IconButton onClick={() => handleView(row.original)}  >
                    <VisibilityIcon />
                </IconButton>
            ),
        },
    ], []);

    if (showCreditHistory) return <ViewCreditHistory selectedCreditHistory={selectedCreditHistory} close={close} />

    return (
        <DashboardCard title="Credit Usage">
            <MaterialReactTable columns={columns} data={creditListData || []} />
        </DashboardCard>
    );
};

export default CreditUsageHistory;


const ViewCreditHistory = ({ selectedCreditHistory, close }) => {
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [showBooking, setShowBooking] = useState();

    const handleView = (booking) => {
        setSelectedBooking(booking);
        setShowBooking(true);
    };

    const closeShowBooking = () => {
        setShowBooking(false);
        setSelectedBooking(null);
    };

    const creditDetails = [
        { label: "Credit ID", value: selectedCreditHistory?.id },
        { label: "User ID", value: selectedCreditHistory?.user_id },
        { label: "Total Credits", value: selectedCreditHistory?.total_credit },
        { label: "Remaining Credits", value: selectedCreditHistory?.credit },
        { label: "Used Credits", value: selectedCreditHistory?.used_credit },
    ];

    if (showBooking) return <ViewBooking
        selectedBooking={selectedBooking}
        close={closeShowBooking}
    />

    return (
        <div className="p-6 bg-white rounded-lg shadow-md max-w-5xl mx-auto">
            <div className="flex items-center mb-4">
                <Button onClick={close} className="mr-4">
                    <ArrowBack />
                </Button>
                <h1 className="text-2xl font-bold text-gray-800">Credit Management ID - {selectedCreditHistory?.id}</h1>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
                {creditDetails.map((detail, index) => (
                    <div key={index} className="flex justify-between p-2 border-b border-gray-200">
                        <span className="font-semibold text-gray-700">{detail.label}:</span>
                        <span className="text-gray-600">{detail.value}</span>
                    </div>
                ))}
            </div>

            {selectedCreditHistory.credit_histories.length > 0 && (
                <div className='my-6'>
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Credit Transaction History</h2>
                    <div className="bg-white  ">
                        <table className="min-w-full bg-white border border-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="py-2 px-4 text-left text-gray-600 font-semibold">Transaction ID</th>
                                    <th className="py-2 px-4 text-left text-gray-600 font-semibold">Transaction Amount</th>
                                    <th className="py-2 px-4 text-left text-gray-600 font-semibold">Transaction Date</th>
                                    <th className="py-2 px-4 text-left text-gray-600 font-semibold">Booking ID</th>
                                    <th className="py-2 px-4 text-left text-gray-600 font-semibold"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {selectedCreditHistory.credit_histories.map((history) => (
                                    <tr key={history.id} className="border-t">
                                        <td className="py-2 px-4 text-gray-800">{history?.id}</td>
                                        <td className="py-2 px-4 text-gray-800">{`$${history.credit_transaction}`}</td>
                                        <td className="py-2 px-4 text-gray-800">{dayjs(history.transaction_date).format('D MMM YYYY HH:mm')}</td>
                                        <td className="py-2 px-4 text-gray-800">{history.booking ? history.booking.id : '-'}</td>
                                        <td className="py-2 px-4 text-gray-800">
                                            <Button variant="contained" onClick={() => handleView(history?.booking)}>
                                                View
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

        </div>
    );
};

const ViewBooking = ({ selectedBooking, close }) => {

    const bookingDetails = [
        { label: "Booking ID", value: selectedBooking?.id },
        { label: "User ID", value: selectedBooking?.userid },
        { label: "PNR", value: selectedBooking?.pnr },
        { label: "Hotel Name", value: selectedBooking?.hotelname },
        { label: "Destination", value: selectedBooking?.destination },
        { label: "Total Price", value: `${selectedBooking?.totalprice} ${selectedBooking?.currency}` },
        { label: "City", value: `${selectedBooking?.city} (${selectedBooking?.citycode})` },
        { label: "Room Type", value: selectedBooking?.roomtype },
        { label: "Room Basis", value: selectedBooking?.roombasis },
        { label: "Check-in Date", value: selectedBooking?.checkin_date && dayjs(selectedBooking?.checkin_date).format('D MMM YYYY') },
        { label: "Check-out Date", value: selectedBooking?.checkout_date && dayjs(selectedBooking?.checkout_date).format('D MMM YYYY') },
        { label: "Country", value: `${selectedBooking?.country} (${selectedBooking?.countrycode})` },
        { label: "Arrival Date", value: selectedBooking?.arrival_date && dayjs(selectedBooking?.arrival_date).format('D MMM YYYY') },
        { label: "Cancellation Deadline", value: selectedBooking?.cxldeadline && dayjs(selectedBooking?.cxldeadline).format('D MMM YYYY') },
        { label: "Rating", value: selectedBooking?.rating },
        { label: "Nights", value: selectedBooking?.nights },
        { label: "Room Count", value: selectedBooking?.roomcount },
        { label: "Adults", value: selectedBooking?.adults },
        { label: "Child Count", value: selectedBooking?.childcount },
        { label: "Agency Reference", value: selectedBooking?.agency_reference },
        { label: "Agency Remarks", value: selectedBooking?.agency_remarks },
        { label: "Late Arrival", value: selectedBooking?.is_late_arrival ? "Yes" : "No" },
        { label: "Connecting Room", value: selectedBooking?.connecting_room ? "Yes" : "No" },
        { label: "Adjoining Room", value: selectedBooking?.adjoining_room ? "Yes" : "No" },
        { label: "Non-Smoking Room", value: selectedBooking?.non_smoking_room ? "Yes" : "No" },
        { label: "Extra Bed", value: selectedBooking?.extra_bed ? "Yes" : "No" },
        { label: "Status", value: selectedBooking?.status },
        { label: "Payment ID", value: selectedBooking?.payment_id },
        { label: "Payment Type", value: selectedBooking?.payment_type },
        { label: "Payment Status", value: selectedBooking?.status },
    ];

    const persons = selectedBooking?.persons || [];

    return (
        <div className="p-6 bg-white rounded-lg shadow-md max-w-5xl mx-auto">
            <div className="flex items-center mb-4">
                <Button onClick={close} className="mr-4" >
                    <ArrowBack />
                </Button>
                <h1 className="text-2xl font-bold text-gray-800">Booking ID - {selectedBooking?.id}</h1>
            </div>
            {persons.length > 0 && (
                <div className='mb-6'>
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Booked Persons</h2>
                    <div className="bg-gray-100 p-4 rounded-lg shadow-inner">
                        {persons.map((person, index) => (
                            <div key={index} className={`flex justify-between p-2 ${index < persons.length - 1 ? 'border-b border-gray-300' : ''}`}>
                                <span className="font-semibold text-gray-700">{`${person.first_name} ${person.last_name}`}</span>
                                <span className="text-gray-600">{`${person.gender}, Age: ${person.age}`}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            <div className="grid grid-cols-2 gap-4 ">
                {bookingDetails.map((detail, index) => (
                    <div key={index} className="flex justify-between p-2 border-b border-gray-200">
                        <span className="font-semibold text-gray-700">{detail.label}:</span>
                        <span className="text-gray-600">{detail.value}</span>
                    </div>
                ))}
            </div>

        </div>
    );
};
