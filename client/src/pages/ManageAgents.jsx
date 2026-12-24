
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, Ticket, ArrowLeft, RefreshCw } from "lucide-react";
import api from "../api";

export default function ManageAgents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAgents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/tickets/agents");
      setAgents(response.data.agents || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load agents."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAgents();
  }, []);

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f5f7fb",
      padding: "35px"
    }}>
      <div style={{ maxWidth: "1100px", margin: "auto" }}>

        <Link
          to="/dashboard"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "#4f46e5",
            textDecoration: "none",
            marginBottom: "25px"
          }}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "25px"
        }}>
          <div>
            <h1 style={{ margin: 0, color: "#172033" }}>
              Manage Agents
            </h1>
            <p style={{ color: "#64748b" }}>
              View your campus support team and their assigned workload.
            </p>
          </div>

          <button
            onClick={loadAgents}
            disabled={loading}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "11px 16px",
              border: "none",
              borderRadius: "8px",
              background: "#4f46e5",
              color: "white",
              cursor: "pointer"
            }}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div style={{
          display: "flex",
          gap: "15px",
          marginBottom: "25px",
          flexWrap: "wrap"
        }}>
          <div style={{
            background: "white",
            padding: "22px",
            borderRadius: "12px",
            flex: "1",
            minWidth: "180px"
          }}>
            <Users color="#4f46e5" size={25} />
            <h2>{agents.length}</h2>
            <p style={{ color: "#64748b" }}>Total Agents</p>
          </div>

          <div style={{
            background: "white",
            padding: "22px",
            borderRadius: "12px",
            flex: "1",
            minWidth: "180px"
          }}>
            <Ticket color="#16a34a" size={25} />
            <h2>
              {agents.reduce(
                (total, agent) =>
                  total + agent.assignedTicketCount,
                0
              )}
            </h2>
            <p style={{ color: "#64748b" }}>Assigned Tickets</p>
          </div>
        </div>

        {error && (
          <div style={{
            padding: "15px",
            background: "#fee2e2",
            color: "#b91c1c",
            borderRadius: "8px",
            marginBottom: "20px"
          }}>
            {error}
          </div>
        )}

        <section style={{
          background: "white",
          borderRadius: "12px",
          padding: "24px",
          overflowX: "auto"
        }}>
          <h2 style={{ marginTop: 0 }}>Support Team</h2>

          {loading ? (
            <p>Loading agents...</p>
          ) : agents.length === 0 ? (
            <div style={{ textAlign: "center", padding: "35px" }}>
              <Users size={35} color="#94a3b8" />
              <h3>No agents found</h3>
              <p style={{ color: "#64748b" }}>
                Create an Agent account to see it here.
              </p>
            </div>
          ) : (
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left"
            }}>
              <thead>
                <tr style={{ background: "#f8fafc" }}>
                  <th style={{ padding: "14px" }}>Agent</th>
                  <th style={{ padding: "14px" }}>Email</th>
                  <th style={{ padding: "14px" }}>Assigned Tickets</th>
                  <th style={{ padding: "14px" }}>Role</th>
                </tr>
              </thead>

              <tbody>
                {agents.map((agent) => (
                  <tr
                    key={agent._id}
                    style={{ borderTop: "1px solid #edf0f5" }}
                  >
                    <td style={{ padding: "16px" }}>
                      <strong>{agent.name}</strong>
                    </td>

                    <td style={{ padding: "16px" }}>
                      {agent.email}
                    </td>

                    <td style={{ padding: "16px" }}>
                      {agent.assignedTicketCount}
                    </td>

                    <td style={{ padding: "16px" }}>
                      <span style={{
                        background: "#eef2ff",
                        color: "#4338ca",
                        padding: "5px 12px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "600"
                      }}>
                        Agent
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </main>
  );
}
