import React from "react";
import { motion } from "motion/react";
import Card from "./Card";
import IconBadge from "./IconBadge";
import { fadeInUp } from "../../utils/animations";

export default function FeatureCard({
  icon,
  title,
  description,
  borderColor = "border-primary",
  iconColor = "text-primary",
  ...props
}) {
  return (
    <motion.div variants={fadeInUp} {...props}>
      <Card hoverable className={`border-t-4 ${borderColor}`}>
        <div className="card-body items-center text-center">
          <IconBadge icon={icon} className={iconColor} />
          <h2 className="card-title">{title}</h2>
          <p>{description}</p>
        </div>
      </Card>
    </motion.div>
  );
}
