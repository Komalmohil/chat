export const newReq = async (req, res) => {
  console.log("req received");
   res.status(200).json({
      message: "Request created successfully",
     // request: newRequest,
    });
}
