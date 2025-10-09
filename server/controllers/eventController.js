import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// ---------------------- Create Event ----------------------
export const createEvent = async (req, res) => {
  const { name, time, duration, strength, venue, artistIds = [], coordinatorIds = [] } = req.body;

  try {
    // Convert latitude/longitude to numbers, store null if missing
    const latitude = venue?.latitude ? Number(venue.latitude) : null;
    const longitude = venue?.longitude ? Number(venue.longitude) : null;

    console.log("Venue data being created (before DB):", {
      name: venue?.name,
      address: venue?.address,
      capacity: Number(venue?.capacity),
      latitude,
      longitude,
    });

    // 1️⃣ Create the venue
    const newVenue = await prisma.venue.create({
      data: {
        name: venue?.name,
        address: venue?.address,
        capacity: Number(venue?.capacity),
        latitude,
        longitude,
      },
    });

    // Log venue data after creation
    console.log("Venue created in DB:", {
      id: newVenue.id,
      name: newVenue.name,
      latitude: newVenue.latitude,
      longitude: newVenue.longitude,
    });

    // 2️⃣ Create the event, connecting host & venue
    const event = await prisma.event.create({
      data: {
        name,
        time: new Date(time),
        duration: Number(duration),
        strength: strength ? Number(strength) : null,
        host: { connect: { id: req.user.id } }, // ensure req.user.id is set via auth middleware
        venue: { connect: { id: newVenue.id } },
        artists: { connect: artistIds.map((id) => ({ id: Number(id) })) },
        coordinators: { connect: coordinatorIds.map((id) => ({ id: Number(id) })) },
      },
      include: { venue: true, artists: true, coordinators: true, host: true },
    });

    // Log event and its venue after event creation
    console.log("Event created with venue:", {
      eventId: event.id,
      venueId: event.venue.id,
      venueLatitude: event.venue.latitude,
      venueLongitude: event.venue.longitude,
    });

    res.status(201).json(event);
  } catch (err) {
    console.error("Error creating event:", err);
    res.status(500).json({ message: "Error creating event" });
    console.log(err)
  }
};

// ---------------------- Get Upcoming Events ----------------------
export const getUpcomingEvents = async (_req, res) => {
  try {
    const events = await prisma.event.findMany({
      where: {
        time: {
          gte: new Date(), // only future events
        },
        isActive:true
      },
      include: { artists: true, coordinators: true, venue: true, host: true },
      orderBy: { time: 'asc' },
    });

    res.json(events);
  } catch (err) {
    console.error("Error fetching upcoming events:", err);
    res.status(500).json({ message: "Error fetching upcoming events" });
  }
};

export const getEventDetails = async (req, res) => {
  try {
    const { eventId } = req.params;

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }
    const event = await prisma.event.findUnique({
      where: {
        id:parseInt(eventId),
        isActive:true
      },
      include: { artists: true, coordinators: true, venue: true, host: true,feedback:{
        where:{
          isActive:true
        }
      }},
    });
    if(!event){
      return res.status(404).json({message:"Event not found"})
    }
    res.json(event);
  } catch (err) {
    console.error("Error fetching event:", err);
    res.status(500).json({ message: "Error fetching event" });
  }
};
export const getEvents = async (_req, res) => {
  try {
    const events = await prisma.event.findMany({
      where:{isActive:true},
      include: { artists: true, coordinators: true, venue: true, host: true},
      orderBy: { time: 'asc' },
    });

    res.json(events);
  } catch (err) {
    console.error("Error fetching upcoming events:", err);
    res.status(500).json({ message: "Error fetching upcoming events" });
  }
};
export const deleteEvents = async (req, res) => {

  try {
    const {eventId} = req.params;
    if(!eventId){
      return res.status(400).json({message:"eventId is required"})
    }
    const event = await prisma.event.findFirst({
      where: { id: Number(eventId),isActive:true },
    });
    if(!event){
      return res.status(404).json({message:"Not found"})
    }
    await prisma.event.update({
      where: { id: Number(eventId) },
      data:{isActive:false}
    })
    await prisma.feedback.updateMany({
      where: { eventId: Number(eventId) },
      data: { isActive: false },
    });
    res.status(200).json({message:"Event deleted succesfully"});
  } catch (err) {
    console.error("Error deleting event:", err);
    res.status(500).json({ message: "Error deleting event" });
  }
};



