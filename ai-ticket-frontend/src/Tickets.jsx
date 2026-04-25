import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Tickets = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/tickets`);
                setTickets(response.data);
            } catch (error) {
                console.error('Error fetching tickets:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchTickets();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h2 className="text-lg font-bold mb-4">Your Tickets</h2>
            <ul>
                {tickets.map((ticket) => (
                    <li key={ticket.id} className="mb-2 p-4 border rounded">
                        <h3 className="font-semibold">{ticket.title}</h3>
                        <p>{ticket.description}</p>
                        <p>Status: {ticket.status}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Tickets;