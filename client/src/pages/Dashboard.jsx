
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Ticket,
  Plus,
  Users,
  LogOut,
  Search,
  Bell,
  Menu,
  X,
  Clock3,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  ArrowUpRight,
  Headset,
  ChevronDown,
  CircleHelp,
} from "lucide-react";

import api from "../api";
import { useAuth } from "../context/AuthContext";

const STATUS_LABELS = {
  open: "Open",
  "in progress": "In Progress",
  resolved: "Resolved",
  closed: "Closed",
};

function getTicketList(response) {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.tickets)) return data.tickets;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.tickets)) return data.data.tickets;

  return [];
}

function formatDate(date) {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getStatusClass(status = "") {
  return status.toLowerCase().replace(/\s+/g, "-");
}

function getInitials(name = "User") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const role = user?.role || "student";
  const isAdmin = role === "admin";
  const isAgent = role === "agent";

  useEffect(() => {
    let active = true;

    async function loadTickets() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/tickets");

        if (active) {
          setTickets(getTicketList(response));
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              "Unable to load tickets. Please try again."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadTickets();

    return () => {
      active = false;
    };
  }, []);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesStatus =
        statusFilter === "All" ||
        ticket.status?.toLowerCase() === statusFilter.toLowerCase();

      const searchText = search.toLowerCase();

      const matchesSearch =
        ticket.title?.toLowerCase().includes(searchText) ||
        ticket.category?.toLowerCase().includes(searchText) ||
        ticket._id?.toLowerCase().includes(searchText);

      return matchesStatus && matchesSearch;
    });
  }, [tickets, search, statusFilter]);

  const stats = useMemo(() => {
    const count = (status) =>
      tickets.filter(
        (ticket) => ticket.status?.toLowerCase() === status
      ).length;

    return [
      {
        label: "Total Tickets",
        value: tickets.length,
        icon: Ticket,
        color: "blue",
        note: "Tickets in your workspace",
      },
      {
        label: "Open Tickets",
        value: count("open"),
        icon: AlertCircle,
        color: "orange",
        note: "Waiting for attention",
      },
      {
        label: "In Progress",
        value: count("in progress"),
        icon: Clock3,
        color: "purple",
        note: "Currently being handled",
      },
      {
        label: "Resolved",
        value: count("resolved") + count("closed"),
        icon: CheckCircle2,
        color: "green",
        note: "Successfully completed",
      },
    ];
  }, [tickets]);

  const pageTitle = isAdmin
    ? "Admin Dashboard"
    : isAgent
      ? "Agent Dashboard"
      : "Student Dashboard";

  // Navigation based on user role
  const navigation = [
    {
      label: "Overview",
      icon: LayoutDashboard,
      to: "/dashboard",
    },
    {
      label: isAdmin ? "All Tickets" : isAgent ? "Assigned Tickets" : "My Tickets",
      icon: Ticket,
      to: "/tickets",
    },
    ...(role === "student"
      ? [
          {
            label: "Create Ticket",
            icon: Plus,
            to: "/tickets/new",
          },
        ]
      : []),
    ...(role === "admin"
      ? [
          {
            label: "Manage Agents",
            icon: Users,
            to: "/agents",
          },
        ]
      : []),
  ];

  return (
    <div className="helpdesk-app">
      {sidebarOpen && (
        <button
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Headset size={22} />
          </div>

          <div>
            <h2>CampusHelp</h2>
            <span>SUPPORT CENTER</span>
          </div>

          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-section-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                to={item.to}
                className={`nav-link ${
                  item.label === "Overview" ? "nav-link-active" : ""
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">
              <CircleHelp size={20} />
            </div>

            <strong>Need help?</strong>
            <p>Contact your campus support team.</p>

            <a href="mailto:support@campushelpdesk.local">
              Get support <ArrowUpRight size={14} />
            </a>
          </div>

          <button className="sidebar-logout" onClick={logout}>
            <LogOut size={18} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <div className="breadcrumb">
            Workspace <span>/</span> <strong>Dashboard</strong>
          </div>

          <div className="topbar-actions">
            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
              <i />
            </button>

            <div className="profile">
              <div className="avatar">{getInitials(user?.name)}</div>

              <div className="profile-info">
                <strong>{user?.name || "User"}</strong>
                <span>
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </span>
              </div>

              <ChevronDown size={16} className="profile-chevron" />
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <div className="eyebrow">CAMPUS SUPPORT PORTAL</div>
              <h1>{pageTitle}</h1>

              <p>
                Welcome back, {user?.name?.split(" ")[0] || "there"}.
                Here's what's happening with your support tickets.
              </p>
            </div>

            {role === "student" && (
              <Link to="/tickets/new" className="primary-button">
                <Plus size={18} />
                Create New Ticket
              </Link>
            )}
          </section>

          <section className="stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <article className="stat-card" key={stat.label}>
                  <div className="stat-card-top">
                    <div className={`stat-icon ${stat.color}`}>
                      <Icon size={21} />
                    </div>

                    <TrendingUp size={17} className="stat-trend" />
                  </div>

                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <p className="stat-note">{stat.note}</p>
                </article>
              );
            })}
          </section>

          <section className="tickets-panel">
            <div className="panel-heading">
              <div>
                <h2>
                  {isAdmin
                    ? "All Support Tickets"
                    : isAgent
                      ? "Assigned Support Tickets"
                      : "My Support Tickets"}
                </h2>

                <p>Track and manage your support requests.</p>
              </div>

              <span className="ticket-count">
                {filteredTickets.length} tickets
              </span>
            </div>

            <div className="table-toolbar">
              <div className="search-box">
                <Search size={18} />

                <input
                  type="search"
                  placeholder="Search tickets..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <select
                className="filter-select"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter tickets by status"
              >
                <option value="All">All statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            {error && <div className="error-message">{error}</div>}

            {loading ? (
              <div className="empty-state">
                <div className="loading-spinner" />
                <p>Loading tickets...</p>
              </div>
            ) : filteredTickets.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <Ticket size={27} />
                </div>

                <h3>No tickets found</h3>

                <p>
                  {search || statusFilter !== "All"
                    ? "Try changing your search or filter."
                    : "There are no support tickets to display yet."}
                </p>

                {role === "student" && (
                  <Link to="/tickets/new" className="primary-button">
                    <Plus size={17} />
                    Create your first ticket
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
                      <th />
                    </tr>
                  </thead>

                  <tbody>
                    {filteredTickets.map((ticket) => (
                      <tr key={ticket._id}>
                        <td>
                          <div className="ticket-title-cell">
                            <span className="ticket-mini-icon">
                              <Ticket size={16} />
                            </span>

                            <div>
                              <strong>{ticket.title}</strong>
                              <small>
                                #{ticket._id?.slice(-7).toUpperCase()}
                              </small>
                            </div>
                          </div>
                        </td>

                        <td>
                          <span className="category-text">
                            {ticket.category || "Other"}
                          </span>
                        </td>

                        <td>
                          <span
                            className={`priority-badge ${getStatusClass(
                              ticket.priority || "medium"
                            )}`}
                          >
                            {ticket.priority || "Medium"}
                          </span>
                        </td>

                        <td>
                          <span
                            className={`status-badge ${getStatusClass(
                              ticket.status || "open"
                            )}`}
                          >
                            <span className="status-dot" />
                            {STATUS_LABELS[ticket.status?.toLowerCase()] ||
                              ticket.status ||
                              "Open"}
                          </span>
                        </td>

                        <td className="date-cell">
                          {formatDate(ticket.createdAt)}
                        </td>

                        <td>
                          <Link
                            to={`/tickets/${ticket._id}`}
                            className="view-ticket-link"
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

          <footer className="dashboard-footer">
            <span>© {new Date().getFullYear()} CampusHelpdesk</span>
            <span>Making campus support simpler.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
