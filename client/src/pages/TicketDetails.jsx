
import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const STATUSES = ["Open", "In Progress", "Resolved", "Closed"];

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

const getInitial = (name) =>
  name?.charAt(0)?.toUpperCase() || "U";

const TicketDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [ticket, setTicket] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [commenting, setCommenting] = useState(false);

  // Admin agent assignment states
  const [agents, setAgents] = useState([]);
  const [assigning, setAssigning] = useState(false);

  const isAdmin = user?.role === "admin";

  // Load ticket details
  const loadTicket = useCallback(async () => {
    try {
      const response = await api.get(`/tickets/${id}`);
      setTicket(response.data.ticket);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not load ticket."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadTicket();
  }, [loadTicket]);

  // Load agents for admin assignment
  useEffect(() => {
    if (!isAdmin) return;

    const loadAgents = async () => {
      try {
        const response = await api.get("/tickets/agents");
        setAgents(response.data.agents || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Could not load agents."
        );
      }
    };

    loadAgents();
  }, [isAdmin]);

  const currentUserId = (
    user?.id || user?._id || ""
  ).toString();

  const assignedAgentId = (
    ticket?.assignedTo?._id ||
    ticket?.assignedTo ||
    ""
  ).toString();

  const isAssignedAgent =
    user?.role === "agent" &&
    assignedAgentId === currentUserId;

  const isTicketOwner = (
    ticket?.createdBy?._id ||
    ticket?.createdBy ||
    ""
  ).toString() === currentUserId;

  const canUpdateStatus = isAdmin || isAssignedAgent;

  // Progress calculation
  const currentStep = STATUSES.indexOf(ticket?.status);

  const progressPercentage = {
    Open: 0,
    "In Progress": 33.33,
    Resolved: 66.67,
    Closed: 100
  }[ticket?.status] ?? 0;

  const progressRatio = Math.max(
    0,
    Math.min(currentStep / (STATUSES.length - 1), 1)
  );

  // Update ticket status
  const updateStatus = async (status) => {
    if (status === ticket.status) return;

    setUpdating(true);
    setError("");
    setSuccess("");

    try {
      await api.patch(`/tickets/${id}/status`, { status });
      await loadTicket();
      setSuccess(`Ticket status updated to ${status}.`);
    } catch (err) {
      setError(
        err.response?.data?.message || "Status update failed."
      );
    } finally {
      setUpdating(false);
    }
  };

  // Assign or reassign ticket to an agent
  const assignTicket = async (agentId) => {
    if (!agentId || assigning) return;

    setAssigning(true);
    setError("");
    setSuccess("");

    try {
      await api.patch(`/tickets/${id}/assign`, { agentId });
      await loadTicket();
      setSuccess("Ticket assigned successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Assignment failed."
      );
    } finally {
      setAssigning(false);
    }
  };

  // Close resolved ticket
  const closeTicket = async () => {
    if (!window.confirm("Are you sure you want to close this ticket?")) {
      return;
    }

    setUpdating(true);
    setError("");
    setSuccess("");

    try {
      await api.patch(`/tickets/${id}/close`);
      await loadTicket();
      setSuccess("Ticket successfully closed.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not close ticket. Please check the backend endpoint."
      );
    } finally {
      setUpdating(false);
    }
  };

  // Add comment
  const addComment = async (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    setCommenting(true);
    setError("");
    setSuccess("");

    try {
      await api.post(`/tickets/${id}/comments`, {
        message: message.trim()
      });

      setMessage("");
      await loadTicket();
      setSuccess("Comment added successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not add comment."
      );
    } finally {
      setCommenting(false);
    }
  };

  if (loading) {
    return (
      <main className="ticket-loading">
        <div className="ticket-spinner" />
        <p>Loading ticket details...</p>
      </main>
    );
  }

  if (!ticket) {
    return (
      <main className="ticket-page">
        <div className="ticket-error-card">
          <h2>Ticket not found</h2>
          <p>
            {error ||
              "This ticket may have been deleted or is unavailable."}
          </p>

          <Link to="/tickets" className="ticket-back-button">
            Back to My Tickets
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="ticket-page">
      <div className="ticket-page-container">

        {/* Breadcrumb */}
        <div className="ticket-breadcrumb">
          <Link to="/dashboard">Dashboard</Link>
          <span>/</span>
          <Link to="/tickets">My Tickets</Link>
          <span>/</span>
          <span>Ticket Details</span>
        </div>

        {error && <div className="ticket-alert">{error}</div>}

        {success && (
          <div className="ticket-success-alert">{success}</div>
        )}

        {/* Ticket Header and Progress */}
        <section className="ticket-heading-card">
          <div className="ticket-heading-top">
            <div>
              <span className="ticket-id">
                TICKET #{ticket._id.slice(-6).toUpperCase()}
              </span>

              <h1>{ticket.title}</h1>

              <p className="ticket-created">
                Submitted by {ticket.createdBy?.name || "User"}
                {" · "}
                {formatDate(ticket.createdAt)}
              </p>
            </div>

            <div className="ticket-heading-badges">
              <span
                className={`ticket-status-badge ${ticket.status
                  .toLowerCase()
                  .replaceAll(" ", "-")}`}
              >
                {ticket.status}
              </span>

              <span
                className={`ticket-priority-badge ${ticket.priority.toLowerCase()}`}
              >
                {ticket.priority} Priority
              </span>
            </div>
          </div>

          {/* Progress Tracker */}
          <div className="ticket-progress-section">
            <div className="ticket-progress-heading">
              <strong>Ticket Progress</strong>
              <span>
                {Math.round(progressPercentage)}% Completed
              </span>
            </div>

            <div
              className="ticket-progress-steps"
              style={{ "--progress-ratio": progressRatio }}
            >
              {STATUSES.map((status, index) => {
                const completed = index < currentStep;
                const active = index === currentStep;

                return (
                  <div
                    key={status}
                    className={`ticket-progress-step ${
                      completed ? "completed" : ""
                    } ${active ? "active" : ""}`}
                  >
                    <span className="ticket-step-dot">
                      {completed ? "✓" : index + 1}
                    </span>

                    <span className="ticket-step-label">
                      {status}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="ticket-progress-description">
              {ticket.status === "Open" &&
                "Your ticket has been submitted and is waiting for support."}

              {ticket.status === "In Progress" &&
                "A support agent is currently working on your issue."}

              {ticket.status === "Resolved" &&
                "Your issue has been resolved. Please confirm and close the ticket."}

              {ticket.status === "Closed" &&
                "This ticket has been completed and officially closed."}
            </p>
          </div>
        </section>

        {/* Main Content */}
        <div className="ticket-content-grid">
          <div className="ticket-main-column">

            {/* Issue Description */}
            <section className="ticket-panel">
              <div className="ticket-panel-heading">
                <div>
                  <span className="ticket-section-icon">▤</span>
                  <h2>Issue Description</h2>
                </div>
              </div>

              <p className="ticket-description">
                {ticket.description}
              </p>

              <div className="ticket-category-row">
                <span>Category</span>
                <strong>{ticket.category}</strong>
              </div>
            </section>

            {/* Conversation */}
            <section className="ticket-panel">
              <div className="ticket-panel-heading">
                <div>
                  <span className="ticket-section-icon">☰</span>
                  <h2>Conversation</h2>
                </div>

                <span className="ticket-count">
                  {ticket.comments?.length || 0} messages
                </span>
              </div>

              <div className="ticket-comments">
                {ticket.comments?.length > 0 ? (
                  ticket.comments.map((comment) => (
                    <div
                      className="ticket-comment"
                      key={comment._id}
                    >
                      <div className="ticket-avatar">
                        {getInitial(comment.author?.name)}
                      </div>

                      <div className="ticket-comment-body">
                        <div className="ticket-comment-meta">
                          <strong>
                            {comment.author?.name || "User"}
                          </strong>

                          <span>
                            {formatDate(comment.createdAt)}
                          </span>
                        </div>

                        <p>{comment.message}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="ticket-empty">
                    <span>💬</span>
                    <strong>No messages yet</strong>
                    <p>
                      Start the conversation by adding a comment.
                    </p>
                  </div>
                )}
              </div>

              {ticket.status !== "Closed" ? (
                <form
                  className="ticket-comment-form"
                  onSubmit={addComment}
                >
                  <label htmlFor="ticket-comment-input">
                    Add a comment
                  </label>

                  <textarea
                    id="ticket-comment-input"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    rows="4"
                    maxLength="1000"
                    required
                  />

                  <div className="ticket-comment-footer">
                    <span>
                      {message.length}/1000 characters
                    </span>

                    <button
                      type="submit"
                      disabled={commenting || !message.trim()}
                    >
                      {commenting ? "Sending..." : "Send Comment"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="ticket-closed-notice">
                  This ticket is closed. New comments are disabled.
                </div>
              )}
            </section>

            {/* Activity History */}
            <section className="ticket-panel">
              <div className="ticket-panel-heading">
                <div>
                  <span className="ticket-section-icon">◷</span>
                  <h2>Activity History</h2>
                </div>
              </div>

              <div className="ticket-activity-list">
                {ticket.activity?.length > 0 ? (
                  [...ticket.activity].reverse().map((item, index) => (
                    <div
                      className="ticket-activity-item"
                      key={item._id || index}
                    >
                      <span className="ticket-activity-dot" />

                      <div>
                        <strong>{item.message}</strong>

                        <p>
                          {item.performedBy?.name || "System"}
                          {" · "}
                          {formatDate(item.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="ticket-muted">
                    No activity recorded yet.
                  </p>
                )}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="ticket-side-column">

            {/* Ticket Information */}
            <section className="ticket-panel ticket-info-panel">
              <h2>Ticket Information</h2>

              <div className="ticket-info-item">
                <span>Ticket ID</span>
                <strong>
                  #{ticket._id.slice(-6).toUpperCase()}
                </strong>
              </div>

              <div className="ticket-info-item">
                <span>Created By</span>
                <strong>
                  {ticket.createdBy?.name || "—"}
                </strong>
              </div>

              <div className="ticket-info-item">
                <span>Assigned To</span>
                <strong>
                  {ticket.assignedTo?.name || "Not assigned"}
                </strong>
              </div>

              <div className="ticket-info-item">
                <span>Created On</span>
                <strong>{formatDate(ticket.createdAt)}</strong>
              </div>

              <div className="ticket-info-item">
                <span>Last Updated</span>
                <strong>{formatDate(ticket.updatedAt)}</strong>
              </div>
            </section>

            {/* Ticket Actions */}
            <section className="ticket-panel ticket-action-panel">
              <h2>Ticket Actions</h2>

              {/* Admin Agent Assignment */}
              {isAdmin && ticket.status !== "Closed" && (
                <div className="ticket-assign-section">
                  <label htmlFor="ticket-agent-select">
                    Assign Support Agent
                  </label>

                  <select
                    id="ticket-agent-select"
                    value={assignedAgentId}
                    disabled={assigning || agents.length === 0}
                    onChange={(e) => assignTicket(e.target.value)}
                  >
                    <option value="" disabled>
                      Select an agent
                    </option>

                    {agents.map((agent) => (
                      <option
                        key={agent._id}
                        value={agent._id}
                      >
                        {agent.name} ({agent.email})
                      </option>
                    ))}
                  </select>

                  {agents.length === 0 && (
                    <p className="ticket-action-hint">
                      No agents available. Create an agent account first.
                    </p>
                  )}

                  {assigning && (
                    <p className="ticket-action-hint">
                      Assigning ticket...
                    </p>
                  )}
                </div>
              )}

              {/* Status Update */}
              {canUpdateStatus && ticket.status !== "Closed" && (
                <>
                  <label htmlFor="ticket-status-select">
                    Update ticket status
                  </label>

                  <select
                    id="ticket-status-select"
                    value={ticket.status}
                    disabled={updating}
                    onChange={(e) => updateStatus(e.target.value)}
                  >
                    {STATUSES
                      .filter((status) => status !== "Closed")
                      .map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                  </select>

                  <p className="ticket-action-hint">
                    The assigned support agent or admin can update the ticket status.
                  </p>
                </>
              )}

              {/* Student Close Ticket */}
              {isTicketOwner && ticket.status === "Resolved" && (
                <div className="ticket-close-action">
                  <p>
                    Has your issue been fixed? Confirm the solution
                    to close this ticket.
                  </p>

                  <button
                    type="button"
                    className="ticket-close-button"
                    disabled={updating}
                    onClick={closeTicket}
                  >
                    {updating
                      ? "Closing..."
                      : "Confirm & Close Ticket"}
                  </button>
                </div>
              )}

              {ticket.status === "Closed" && (
                <div className="ticket-closed-notice">
                  <strong>✓ Ticket Closed</strong>
                  <p>This issue has been completed.</p>
                </div>
              )}

              {!canUpdateStatus &&
                !isTicketOwner &&
                ticket.status !== "Closed" && (
                  <div className="ticket-readonly-message">
                    <span>ⓘ</span>
                    <p>
                      You can view this ticket and participate in
                      the conversation. Only authorized users can
                      update its status.
                    </p>
                  </div>
                )}

              <Link to="/tickets" className="ticket-back-link">
                ← Back to My Tickets
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default TicketDetails;
