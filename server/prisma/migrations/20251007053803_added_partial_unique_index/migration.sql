-- DropIndex
DROP INDEX "public"."Feedback_userId_eventId_key";
CREATE UNIQUE INDEX unique_active_feedback
ON "Feedback"("userId", "eventId")
WHERE "isActive" = true;
