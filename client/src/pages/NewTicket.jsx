
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Send,
  Ticket,
  FileText,
  Tag,
  AlertCircle,
  CheckCircle2,
  Headset,
  Lightbulb,
} from "lucide-react";
import api from "../api";

const NewTicket = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Technical",
    priority: "Medium",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim() || !form.description.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (form.title.trim().length < 5) {
      setError("Issue title must contain at least 5 characters.");
      return;
    }

    if (form.description.trim().length < 10) {
      setError("Please provide a little more detail about your issue.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/tickets", {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        priority: form.priority,
      });

      navigate("/dashboard", {
        replace: true,
        state: { message: "Your support ticket was created successfully." },
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not create ticket. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="new-ticket-page">
      <div className="new-ticket-topbar">
        <Link to="/dashboard" className="new-ticket-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="new-ticket-top-brand">
          <div className="new-ticket-brand-icon">
            <Headset size={20} />
          </div>
          CampusHelpdesk
        </div>
      </div>

      <div className="new-ticket-content">
        <div className="new-ticket-heading">
          <div className="new-ticket-eyebrow">
            <Ticket size={15} />
            SUPPORT CENTER
          </div>

          <h1>Create a Support Ticket</h1>
          <p>
            Tell us what is happening. Our campus support team will help you
            resolve the issue.
          </p>
        </div>

        <div className="new-ticket-layout">
          <form className="new-ticket-card" onSubmit={handleSubmit}>
            <div className="new-ticket-card-heading">
              <div>
                <h2>Ticket Information</h2>
                <p>Fields marked with * are required.</p>
              </div>
              <div className="new-ticket-card-icon">
                <FileText size={22} />
              </div>
            </div>

            {error && (
              <div className="new-ticket-error" role="alert">
                <AlertCircle size={18} />
                {error}
              </div>
            )}

            <div className="new-ticket-field">
              <label htmlFor="title">Issue title <span>*</span></label>
              <input
                id="title"
                name="title"
                type="text"
                value={form.title}
                onChange={handleChange}
                maxLength={120}
                placeholder="e.g. College Wi-Fi is not working"
                required
              />
              <small>Give your issue a short, clear title.</small>
            </div>

            <div className="new-ticket-field">
              <label htmlFor="description">
                Describe your issue <span>*</span>
              </label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                maxLength={2000}
                rows={6}
                placeholder="Explain what happened, where it happened, and what you have already tried..."
                required
              />
              <div className="new-ticket-char-count">
                {form.description.length}/2000 characters
              </div>
            </div>

            <div className="new-ticket-form-grid">
              <div className="new-ticket-field">
                <label htmlFor="category">Category <span>*</span></label>
                <div className="new-ticket-select-wrap">
                  <Tag size={17} />
                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                  >
                    <option value="Technical">Technical</option>
                    <option value="Network">Network</option>
                    <option value="Account">Account</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="new-ticket-field">
                <label htmlFor="priority">Priority <span>*</span></label>
                <div className="new-ticket-select-wrap">
                  <AlertCircle size={17} />
                  <select
                    id="priority"
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="new-ticket-actions">
              <button
                type="button"
                className="new-ticket-cancel"
                onClick={() => navigate("/dashboard")}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="new-ticket-submit"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Ticket"}
                {!loading && <Send size={17} />}
              </button>
            </div>
          </form>

          <aside className="new-ticket-sidebar">
            <div className="new-ticket-help-card">
              <div className="new-ticket-help-icon">
                <Lightbulb size={23} />
              </div>
              <h3>Tips for faster support</h3>
              <p>Help our team understand your issue quickly.</p>

              <div className="new-ticket-tip">
                <CheckCircle2 size={17} />
                <span>Use a specific and clear title.</span>
              </div>
              <div className="new-ticket-tip">
                <CheckCircle2 size={17} />
                <span>Explain when and where it happened.</span>
              </div>
              <div className="new-ticket-tip">
                <CheckCircle2 size={17} />
                <span>Mention any error messages you see.</span>
              </div>
              <div className="new-ticket-tip">
                <CheckCircle2 size={17} />
                <span>Choose the appropriate priority.</span>
              </div>
            </div>

            <div className="new-ticket-info-card">
              <div className="new-ticket-info-icon">
                <Headset size={20} />
              </div>
              <div>
                <h3>Need assistance?</h3>
                <p>
                  Submit your ticket and our support team will review your
                  request.
                </p>
              </div>
            </div>
          </aside>
        </div>

        <div className="new-ticket-footer">
          CampusHelpdesk · Your campus support, all in one place.
        </div>
      </div>
    </div>
  );
};

export default NewTicket;
