import { எண்ணிக்கை, புதிப்பு } from "../மூலம்/குறியீட்டு.ts";
import { expect } from "aegir/chai";

describe("எண்ணிக்கை", function () {
  const எண்ணிக்கை_ = new எண்ணிக்கை();

  describe("பதிப்பு", () => {
    expect(typeof புதிப்பு).to.equal("string");
  });

  describe("முறைமைகள் சோதனை", () => {
    it("கிடைக்கும் முறைமைகள் பின்கொடுக்க வேண்டும்", function () {
      expect(Array.isArray(எண்ணிக்கை_.முறைமைகள்)).to.be.true();
      expect(எண்ணிக்கை_.முறைமைகள்.length).to.be.greaterThan(1);
    });
  });

  describe("உரைக்கு", function () {
    for (const முறைமை of எண்ணிக்கை_.முறைமைகள்) {
      it(முறைமை, function () {
        const எண் = 123.456;
        expect(
          எண்ணிக்கை_.எண்ணுக்கு({
            உரை: எண்ணிக்கை_.உரைக்கு({ எண், மொழி: முறைமை }),
            மொழி: முறைமை,
          }),
        ).to.equal(எண்);
      });
    }
  });

  describe("எண்ணுக்கு", function () {
    for (const முறைமை of எண்ணிக்கை_.முறைமைகள்) {
      it(முறைமை, function () {
        const எண் = 123.456;
        expect(
          எண்ணிக்கை_.எண்ணுக்கு({
            உரை: எண்ணிக்கை_.உரைக்கு({ எண், மொழி: முறைமை }),
          }),
        ).to.equal(எண்);
      });
    }
  });
});
