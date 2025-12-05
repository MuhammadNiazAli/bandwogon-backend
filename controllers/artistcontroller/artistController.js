import Artist from "../../models/artistmodel/Artist.js";

export const createArtist = async (req, res, next) => {
  try {
    const {
      profile,
      artistName,
      location,
      bio,
      shows,
      startMonth,
      startYear,
      genres,
      socialLinks,
      paymentLinks,
      adminApproved,
      addedUsers,
    } = req.body;

    if (!artistName || !location || !bio) {
      return res.status(400).json({
        success: false,
        message: "Artist name, location, and bio are required.",
      });
    }

    const defaultAdmin = {
      name: "Andy Warhool",
      username: "andywarhool234",
      avatar: "/assets/artist/admin.png",
      approved: adminApproved || false,
    };

    const newArtist = await Artist.create({
      profile,
      artistName,
      location,
      bio,
      shows,
      startMonth,
      startYear,
      genres,
      socialLinks,
      paymentLinks,
      adminApproved,
      addedUsers,
      adminAccounts: [defaultAdmin],
      createdBy: req.user?._id || null,
    });

    return res.status(201).json({
      success: true,
      message: "Artist created successfully",
      artist: newArtist,
    });
  } catch (err) {
    console.error("Artist creation error:", err);
    next(err);
  }
};

export const getArtists = async (req, res, next) => {
  try {
    const artists = await Artist.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, artists });
  } catch (err) {
    console.error("Get artists error:", err);
    next(err);
  }
};

export const getArtistById = async (req, res, next) => {
  try {
    const artist = await Artist.findById(req.params.id);
    if (!artist)
      return res
        .status(404)
        .json({ success: false, message: "Artist not found" });
    res.json({ success: true, artist });
  } catch (err) {
    console.error("Get artist by ID error:", err);
    next(err);
  }
};

export const toggleAdminApproval = async (req, res, next) => {
  try {
    const { artistId, adminName } = req.body;

    const artist = await Artist.findById(artistId);
    if (!artist)
      return res
        .status(404)
        .json({ success: false, message: "Artist not found" });

    const admin = artist.adminAccounts.find(
      (a) => a.name.toLowerCase() === adminName.toLowerCase()
    );
    if (!admin)
      return res
        .status(404)
        .json({ success: false, message: "Admin not found" });

    admin.approved = !admin.approved;
    await artist.save();

    res.status(200).json({
      success: true,
      message: `Admin ${adminName} approval toggled`,
      artist,
    });
  } catch (err) {
    console.error("Toggle admin approval error:", err);
    next(err);
  }
};

export const addArtistUser = async (req, res, next) => {
  try {
    const { artistId, email } = req.body;

    if (!email)
      return res
        .status(400)
        .json({ success: false, message: "Email is required" });

    const artist = await Artist.findById(artistId);
    if (!artist)
      return res
        .status(404)
        .json({ success: false, message: "Artist not found" });

    if (artist.addedUsers.includes(email))
      return res
        .status(400)
        .json({ success: false, message: "User already added" });

    artist.addedUsers.push(email);
    await artist.save();

    res.status(200).json({
      success: true,
      message: "User added successfully",
      artist,
    });
  } catch (err) {
    console.error("Add user error:", err);
    next(err);
  }
};

export const updateSocialLink = async (req, res, next) => {
  try {
    const { artistId, key, value } = req.body;

    if (!artistId || !key)
      return res
        .status(400)
        .json({ success: false, message: "Artist ID and key required" });

    const artist = await Artist.findById(artistId);
    if (!artist)
      return res
        .status(404)
        .json({ success: false, message: "Artist not found" });

    if (!artist.socialLinks.hasOwnProperty(key))
      return res
        .status(400)
        .json({ success: false, message: "Invalid social key" });

    artist.socialLinks[key] = value;
    await artist.save();

    res.status(200).json({
      success: true,
      message: "Social link updated",
      socialLinks: artist.socialLinks,
    });
  } catch (err) {
    console.error("Update social link error:", err);
    next(err);
  }
};

export const updatePaymentLink = async (req, res, next) => {
  try {
    const { artistId, key, value } = req.body;

    if (!artistId || !key)
      return res
        .status(400)
        .json({ success: false, message: "Artist ID and key required" });

    const artist = await Artist.findById(artistId);
    if (!artist)
      return res
        .status(404)
        .json({ success: false, message: "Artist not found" });

    if (!artist.paymentLinks.hasOwnProperty(key))
      return res
        .status(400)
        .json({ success: false, message: "Invalid payment key" });

    artist.paymentLinks[key] = value;
    await artist.save();

    res.status(200).json({
      success: true,
      message: "Payment link updated",
      paymentLinks: artist.paymentLinks,
    });
  } catch (err) {
    console.error("Update payment link error:", err);
    next(err);
  }
};
