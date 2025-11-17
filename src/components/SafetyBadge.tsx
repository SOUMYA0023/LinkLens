interface SafetyBadgeProps {
  status: 'safe' | 'suspicious' | 'unreachable';
}

export default function SafetyBadge({ status }: SafetyBadgeProps) {
  const getStatusInfo = () => {
    switch (status) {
      case 'safe':
        return {
          text: 'Safe',
          color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
          dotColor: 'bg-green-500'
        };
      case 'suspicious':
        return {
          text: 'Suspicious',
          color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
          dotColor: 'bg-yellow-500'
        };
      case 'unreachable':
        return {
          text: 'Unreachable',
          color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
          dotColor: 'bg-red-500'
        };
      default:
        return {
          text: 'Unknown',
          color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
          dotColor: 'bg-gray-500'
        };
    }
  };

  const { text, color, dotColor } = getStatusInfo();

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${color}`}>
      <span className={`w-2 h-2 rounded-full mr-2 ${dotColor}`}></span>
      {text}
    </div>
  );
}