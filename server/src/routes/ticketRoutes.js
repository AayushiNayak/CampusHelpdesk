
const express = require("express");
const mongoose = require("mongoose");

const Ticket = require("../models/Ticket");
const User = require("../models/User");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

const VALID_STATUSES = ["Open", "In Progress", "Resolved"];
const VALID_PRIORITIES = ["Low", "Medium", "High"];
const VALID_CATEGORIES = [
  "Technical",
  "Network",
  "Account",
  "Infrastructure",
  "Other"
];

// Helper: check whether the logged-in user can access a ticket
const canAccessTicket = (ticket, user) => {
  if (user.role === "admin") return true;

  if (user.role === "student") {
    return ticket.createdBy.toString() === user._id.toString();
  }

  if (user.role === "agent") {
    return (
      ticket.assignedTo &&
      ticket.assignedTo.toString() === user._id.toString()
    );
  }

  return false;
};

// --------------------------------------------------
// CREATE A NEW TICKET
// POST /api/tickets
// --------------------------------------------------
router.post("/", protect, authorize("student"), async (req, res, next) => {
  try {
    const { title, description, category, priority } = req.body;

    if (!title || !description || !category || !priority) {
      return res.status(400).json({
        message: "Please provide all required ticket details."
      });
    }

    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({
        message: "Invalid ticket category."
      });
    }

    if (!VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({
        message: "Invalid ticket priority."
      });
    }

    const ticket = await Ticket.create({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      status: "Open",
      createdBy: req.user._id,
      assignedTo: null,
      comments: [],
      activity: [
        {
          action: "Ticket created",
          user: req.user._id,
          details: "Ticket was created."
        }
      ]
    });

    const populatedTicket = await Ticket.findById(ticket._id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");

    res.status(201).json({
      message: "Ticket created successfully.",
      ticket: populatedTicket
    });
  } catch (error) {
    next(error);
  }
});

// --------------------------------------------------
// GET ALL TICKETS FOR THE LOGGED-IN USER
// GET /api/tickets
// --------------------------------------------------
router.get("/", protect, async (req, res, next) => {
  try {
    let filter = {};

    if (req.user.role === "student") {
      filter.createdBy = req.user._id;
    } else if (req.user.role === "agent") {
      filter.assignedTo = req.user._id;
    } else if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "You are not authorized to view tickets."
      });
    }

    const tickets = await Ticket.find(filter)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: tickets.length,
      tickets
    });
  } catch (error) {
    next(error);
  }
});

// --------------------------------------------------
// GET TICKET STATISTICS
// GET /api/tickets/stats
// --------------------------------------------------
router.get("/stats", protect, async (req, res, next) => {
  try {
    let filter = {};

    if (req.user.role === "student") {
      filter.createdBy = req.user._id;
    } else if (req.user.role === "agent") {
      filter.assignedTo = req.user._id;
    } else if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "You are not authorized to view statistics."
      });
    }

    const [total, open, inProgress, resolved, closed] = await Promise.all([
      Ticket.countDocuments(filter),
      Ticket.countDocuments({ ...filter, status: "Open" }),
      Ticket.countDocuments({ ...filter, status: "In Progress" }),
      Ticket.countDocuments({ ...filter, status: "Resolved" }),
      Ticket.countDocuments({ ...filter, status: "Closed" })
    ]);

    res.status(200).json({
      total,
      open,
      inProgress,
      resolved,
      closed
    });
  } catch (error) {
    next(error);
  }
});

// --------------------------------------------------
// GET ALL AGENTS (ADMIN ONLY)
// GET /api/tickets/agents
// IMPORTANT: Keep this route ABOVE /:id
// --------------------------------------------------
router.get(
  "/agents",
  protect,
  authorize("admin"),
  async (req, res, next) => {
    try {
      const agents = await User.find({ role: "agent" })
        .select("name email createdAt")
        .sort({ name: 1 })
        .lean();

      const agentsWithCounts = await Promise.all(
        agents.map(async (agent) => {
          const assignedTicketCount = await Ticket.countDocuments({
            assignedTo: agent._id
          });

          return {
            ...agent,
            assignedTicketCount
          };
        })
      );

      res.status(200).json({
        count: agentsWithCounts.length,
        agents: agentsWithCounts
      });
    } catch (error) {
      next(error);
    }
  }
);

// --------------------------------------------------
// ASSIGN TICKET TO AN AGENT (ADMIN ONLY)
// PATCH /api/tickets/:id/assign
// --------------------------------------------------
router.patch(
  "/:id/assign",
  protect,
  authorize("admin"),
  async (req, res, next) => {
    try {
      const { agentId } = req.body;

      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({
          message: "Invalid ticket ID."
        });
      }

      if (!mongoose.Types.ObjectId.isValid(agentId)) {
        return res.status(400).json({
          message: "Please provide a valid agent ID."
        });
      }

      const ticket = await Ticket.findById(req.params.id);

      if (!ticket) {
        return res.status(404).json({
          message: "Ticket not found."
        });
      }

      const agent = await User.findOne({
        _id: agentId,
        role: "agent"
      });

      if (!agent) {
        return res.status(404).json({
          message: "Agent not found."
        });
      }

      ticket.assignedTo = agent._id;

      ticket.activity.push({
        action: "Ticket assigned",
        user: req.user._id,
        details: `Ticket assigned to ${agent.name}.`
      });

      await ticket.save();

      const updatedTicket = await Ticket.findById(ticket._id)
        .populate("createdBy", "name email")
        .populate("assignedTo", "name email");

      res.status(200).json({
        message: "Ticket assigned successfully.",
        ticket: updatedTicket
      });
    } catch (error) {
      next(error);
    }
  }
);

// --------------------------------------------------
// GET A SINGLE TICKET
// GET /api/tickets/:id
// --------------------------------------------------
router.get("/:id", protect, async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid ticket ID."
      });
    }

    const ticket = await Ticket.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found."
      });
    }

    if (!canAccessTicket(ticket, req.user)) {
      return res.status(403).json({
        message: "You are not authorized to view this ticket."
      });
    }

    res.status(200).json({ ticket });
  } catch (error) {
    next(error);
  }
});

// --------------------------------------------------
// UPDATE TICKET STATUS (AGENT / ADMIN)
// PATCH /api/tickets/:id/status
// --------------------------------------------------
router.patch(
  "/:id/status",
  protect,
  authorize("agent", "admin"),
  async (req, res, next) => {
    try {
      const { status } = req.body;

      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({
          message: "Invalid ticket ID."
        });
      }

      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({
          message: "Invalid status. Choose Open, In Progress, or Resolved."
        });
      }

      const ticket = await Ticket.findById(req.params.id);

      if (!ticket) {
        return res.status(404).json({
          message: "Ticket not found."
        });
      }

      if (
        req.user.role === "agent" &&
        (!ticket.assignedTo ||
          ticket.assignedTo.toString() !== req.user._id.toString())
      ) {
        return res.status(403).json({
          message: "You can only update tickets assigned to you."
        });
      }

      if (ticket.status === "Closed") {
        return res.status(400).json({
          message: "Closed tickets cannot be updated."
        });
      }

      const previousStatus = ticket.status;
      ticket.status = status;

      ticket.activity.push({
        action: "Status updated",
        user: req.user._id,
        details: `Status changed from ${previousStatus} to ${status}.`
      });

      await ticket.save();

      const updatedTicket = await Ticket.findById(ticket._id)
        .populate("createdBy", "name email")
        .populate("assignedTo", "name email");

      res.status(200).json({
        message: "Ticket status updated successfully.",
        ticket: updatedTicket
      });
    } catch (error) {
      next(error);
    }
  }
);

// --------------------------------------------------
// CLOSE A RESOLVED TICKET (STUDENT OWNER ONLY)
// PATCH /api/tickets/:id/close
// --------------------------------------------------
router.patch(
  "/:id/close",
  protect,
  authorize("student"),
  async (req, res, next) => {
    try {
      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({
          message: "Invalid ticket ID."
        });
      }

      const ticket = await Ticket.findById(req.params.id);

      if (!ticket) {
        return res.status(404).json({
          message: "Ticket not found."
        });
      }

      if (ticket.createdBy.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          message: "You can only close your own tickets."
        });
      }

      if (ticket.status !== "Resolved") {
        return res.status(400).json({
          message: "Only resolved tickets can be closed."
        });
      }

      ticket.status = "Closed";

      ticket.activity.push({
        action: "Ticket closed",
        user: req.user._id,
        details: "Student confirmed that the issue was resolved."
      });

      await ticket.save();

      const updatedTicket = await Ticket.findById(ticket._id)
        .populate("createdBy", "name email")
        .populate("assignedTo", "name email");

      res.status(200).json({
        message: "Ticket closed successfully.",
        ticket: updatedTicket
      });
    } catch (error) {
      next(error);
    }
  }
);

// --------------------------------------------------
// ADD A COMMENT
// POST /api/tickets/:id/comments
// --------------------------------------------------
router.post("/:id/comments", protect, async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid ticket ID."
      });
    }

    if (!message || !message.trim()) {
      return res.status(400).json({
        message: "Comment cannot be empty."
      });
    }

    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found."
      });
    }

    if (!canAccessTicket(ticket, req.user)) {
      return res.status(403).json({
        message: "You are not authorized to comment on this ticket."
      });
    }

    if (ticket.status === "Closed") {
      return res.status(400).json({
        message: "Comments cannot be added to closed tickets."
      });
    }

    ticket.comments.push({
      user: req.user._id,
      message: message.trim(),
      createdAt: new Date()
    });

    ticket.activity.push({
      action: "Comment added",
      user: req.user._id,
      details: "A new comment was added to the ticket."
    });

    await ticket.save();

    const updatedTicket = await Ticket.findById(ticket._id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");

    res.status(201).json({
      message: "Comment added successfully.",
      ticket: updatedTicket
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
