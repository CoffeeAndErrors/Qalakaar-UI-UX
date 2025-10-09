import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const submitFeedback = async (req, res) => {
try {
    const {eventId, review, stars } = req.body;
    const userId = req.user.id;
    if (!eventId || !stars) {
      return res.status(400).json({ message: "eventId and stars are required" });
    }

    if (stars < 1 || stars > 5) {
      return res.status(400).json({ message: "Stars must be between 1 and 5" });
    }

    if (review && review.trim() === '') {
      return res.status(400).json({ message: "Review cannot contain only spaces" });
    }
    const feedback = await prisma.feedback.create({
      data: {
        userId,
        eventId,
        review:review?.trim() || null,
        stars,
      },
    });

    res.status(201).json({ message: "Feedback submitted successfully", feedback });
  } catch (error) {
    console.error("Error submitting feedback:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getFeedback = async (req, res) => {
try {
    const { eventId } = req.params;

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const feedbacks = await prisma.feedback.findMany({
      where: { eventId: Number(eventId),isActive:true },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json({ feedbacks });
  } catch (error) {
    console.error("Error fetching feedback:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const deleteFeedback = async (req, res) => {
try {
    const { feedbackId } = req.params;

    if (!feedbackId) {
      return res.status(400).json({ message: "feedbackId is required" });
    }

    const feedback = await prisma.feedback.findFirst({
      where: { id: Number(feedbackId),isActive:true }
    });
    if(!feedback){
      return res.status(404).json({message:"Not found"})
    }
    await prisma.feedback.update({
      where: { id: Number(feedbackId) },
      data:{isActive:false}
    })

    res.status(200).json({message:"Feedback has been deleted"});
  } catch (error) {
    console.error("Error deleting feedback:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const editFeedback = async (req, res) => {
  try {
    const { feedbackId } = req.params;   
    const { eventId, review, stars } = req.body;  
    const userId = req.user.id; 

    if (!feedbackId) {
      return res.status(400).json({ message: "feedbackId is required" });
    }
    if (!eventId || stars === undefined) {
      return res.status(400).json({ message: "eventId and stars are required" });
    }

    const feedback = await prisma.feedback.findFirst({
      where: { id: Number(feedbackId),isActive:true },
    });

    if (!feedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }

    const updatedFeedback = await prisma.feedback.update({
      where: { id: Number(feedbackId),isActive:true },
      data: {
        userId,
        eventId,
        review,
        stars,
      },
    });

    return res.status(200).json({
      message: "Feedback has been updated",
      updatedFeedback,  
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
