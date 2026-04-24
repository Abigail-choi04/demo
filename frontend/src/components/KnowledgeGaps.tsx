import React from 'react';

// Define the props interface for type safety
interface KnowledgeGapsProps {
  gaps: string | string[]; // The component can accept a string or an array
}

const KnowledgeGaps: React.FC<KnowledgeGapsProps> = ({ gaps }) => {
  let gapItems: string[] = [];

  // --- THIS IS THE FIX ---
  // Check if 'gaps' is a string and not empty, then split it into an array
  if (typeof gaps === 'string' && gaps.trim() !== "") {
    // Split by newline and filter out any empty lines that might result
    gapItems = gaps.split('\n').filter(item => item.trim() !== "");
  } 
  // Else, check if it's already an array
  else if (Array.isArray(gaps)) {
    gapItems = gaps;
  }
  // -----------------------

  // If there are no items to display, show a message
  if (gapItems.length === 0) {
    return <p className="text-sm text-gray-500">No knowledge gaps detected.</p>;
  }

  // If there are items, map over them and display the list
  return (
    <div className="mt-4">
      <h3 className="text-lg font-semibold mb-2">Knowledge Gaps Found:</h3>
      <ul className="list-disc list-inside bg-gray-50 p-4 rounded-md border">
        {gapItems.map((gap, index) => (
          <li key={index} className="text-gray-700 mb-1">
            {/* Remove any leading characters like '-' or '*' from the AI's response */}
            {gap.replace(/^[*\-]\s*/, '')}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default KnowledgeGaps;

