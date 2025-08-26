export default function InfoPanels() {
  return (
    <div className="flex justify-between w-[80vw] max-w-5xl mt-8 text-left">
      {/* Left Section */}
      <div>
        <h4 className="font-semibold">Lives in</h4>
        <p>27/2 Ram Babu RD, Mymensingh, Bangladesh</p>

        <h4 className="font-semibold mt-4">Hobbies</h4>
        <p>Hiking, Camping, Drawing, Cooking, Gaming</p>

        <h4 className="font-semibold mt-4">Education</h4>
        <p>
          Master in Fine Arts <br />
          Bachelor in Graphics Design <br />
          Minor in Human Computer Interaction
        </p>
      </div>

      {/* Right Section */}
      <div className="text-right">
        <h4 className="font-semibold">Experience</h4>
        <p>8 years experience as web developer.</p>

        <h4 className="font-semibold mt-4">Projects done</h4>
        <p>I've crafted 369 websites so far</p>

        <h4 className="font-semibold mt-4">Awards</h4>
        <p>
          2020 Webby Award <br />
          2023 FWA Site of the Day
        </p>
      </div>
    </div>
  );
}
