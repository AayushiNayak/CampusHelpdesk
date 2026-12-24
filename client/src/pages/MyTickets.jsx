
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, Ticket, ArrowUpRight } from "lucide-react";
import api from "../api";

function getTickets(response) {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.tickets)) return data.tickets;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.tickets)) return data.data.tickets;

  return [];
}

function statusClass(status = "") {
  return status.toLowerCase().replace(/\s+/g, "-");
}

export default function MyTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    async function fetchTickets() {
      try {
        setLoading(true);
        const response = await api.get("/tickets");
        setTickets(getTickets(response));
      } catch (err) {
        setError(
          err.response?.data?.message || "Could not load your tickets."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchTickets();
  }, []);

  const visibleTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesFilter =
        filter === "All" ||
        ticket.status?.toLowerCase() === filter.toLowerCase();

      const term = search.toLowerCase();

      const matchesSearch =
        ticket.title?.toLowerCase().includes(term) ||
        ticket.category?.toLowerCase().includes(term) ||
        ticket._id?.toLowerCase().includes(term);

      return matchesFilter && matchesSearch;
    });
  }, [tickets, search, filter]);

  return (
    <div className="page-content">
        <nav className="page-navigation">
  <Link to="/dashboard">Overview</Link>
  <Link to="/tickets">My Tickets</Link>
  <Link to="/tickets/new">Create Ticket</Link>
</nav>
      <div className="page-heading">
        <div>
          <div className="eyebrow">SUPPORT CENTER</div>
          <h1>My Tickets</h1>
          <p>View and track your support requests.</p>
        </div>

        <Link to="/tickets/new" className="primary-button">
          <Plus size={18} /> Create Ticket
        </Link>
      </div>

      <section className="tickets-panel">
        <div className="table-toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your tickets..."
            />
          </div>

          <select
            className="filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
            <option>Closed</option>
          </select>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="empty-state">Loading tickets...</div>
        ) : visibleTickets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><Ticket size={27} /></div>
            <h3>No tickets found</h3>
            <p>
              {tickets.length === 0
                ? "You haven't created a support ticket yet."
                : "Try changing your search or status filter."}
            </p>
            {tickets.length === 0 && (
              <Link to="/tickets/new" className="primary-button">
                <Plus size={17} /> Create your first ticket
              </Link>
            )}
          </div>
        ) : (
          <div className="table-scroll">
            <table className="tickets-table">
              <thead>
                <tr>
                  <th>Ticket</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {visibleTickets.map((ticket) => (
                  <tr key={ticket._id}>
                    <td>
                      <div className="ticket-title-cell">
                        <span className="ticket-mini-icon">
                          <Ticket size={16} />
                        </span>
                        <div>
                          <strong>{ticket.title}</strong>
                          <small>#{ticket._id?.slice(-7).toUpperCase()}</small>
                        </div>
                      </div>
                    </td>
                    <td>{ticket.category || "Other"}</td>
                    <td>
                      <span className={`priority-badge ${statusClass(ticket.priority || "medium")}`}>
                        {ticket.priority || "Medium"}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${statusClass(ticket.status || "open")}`}>
                        <span className="status-dot" />
                        {ticket.status || "Open"}
                      </span>
                    </td>
                    <td>
                      {ticket.createdAt
                        ? new Date(ticket.createdAt).toLocaleDateString("en-IN")
                        : "—"}
                    </td>
                    <td>
                      <Link
                        className="view-ticket-link"
                        to={`/tickets/${ticket._id}`}
                      >
                        View <ArrowUpRight size={15} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
