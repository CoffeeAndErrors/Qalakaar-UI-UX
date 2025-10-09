import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Haversine formula to calculate distance between two points in meters
function getDistanceFromLatLonInMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000; // Earth radius in meters
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// ---------------------- Check-In Controller ----------------------
export const checkin = async (req, res) => {
  const { eventId, location, latitude, longitude } = req.body;

  try {
    // 1️⃣ Convert inputs to numbers and validate
    const lat = Number(latitude);
    const lon = Number(longitude);

    if (isNaN(lat) || isNaN(lon)) {
      return res.status(400).json({ message: "Invalid latitude or longitude" });
    }

    // 2️⃣ Fetch event with venue coordinates
    const event = await prisma.event.findUnique({
      where: { id: Number(eventId) },
      include: { venue: true },
    });

    if (!event) return res.status(404).json({ message: "Event not found" });

    const venueLat = Number(event.venue.latitude);
    const venueLon = Number(event.venue.longitude);

    if (isNaN(venueLat) || isNaN(venueLon)) {
      return res.status(500).json({ message: "Venue has invalid coordinates" });
    }

    // 3️⃣ Compute distance
    const distance = getDistanceFromLatLonInMeters(lat, lon, venueLat, venueLon);
    console.log("Distance in meters:", distance);

    const allowedDistance = 1000; // meters
    if (distance > allowedDistance) {
      return res.status(400).json({
        message: `Too far from venue (${Math.round(distance)}m)`,
      });
    }

    // 4️⃣ Save check-in
    const checkIn = await prisma.checkIn.create({
      data: {
        userId: req.user.id,
        eventId: Number(eventId),
        location,
        latitude: lat,
        longitude: lon,
      },
    });

    res.json({ message: "Checked in successfully!", checkIn });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating check-in" });
  }
};
