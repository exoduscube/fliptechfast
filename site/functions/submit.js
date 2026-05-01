export async function onRequestPost(context) {
  const formData = await context.request.formData();

  const lead = {};
  for (const [key, value] of formData.entries()) {
    lead[key] = value;
  }

  console.log("New FlipTechFast lead:", JSON.stringify(lead));

  return Response.redirect("https://fliptechfast.us/thankyou.html", 303);
}