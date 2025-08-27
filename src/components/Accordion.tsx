import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  content: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border-b" aria-expanded={isOpen}>
      <button onClick={toggleAccordion} className="w-full text-left p-4">
        {title}
      </button>
      {isOpen && <div className="p-4">{content}</div>}
    </div>
  );
};

export default Accordion;
