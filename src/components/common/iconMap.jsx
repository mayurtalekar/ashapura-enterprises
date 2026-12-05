import {
  FaHome, FaBullhorn, FaBuilding, FaNetworkWired, FaFileSignature, FaHardHat,
  FaAward, FaUsers, FaCommentDots, FaMapMarkedAlt, FaHandshake, FaHeadset,
  FaShieldAlt, FaEye, FaCheckCircle, FaChartLine, FaRoad, FaSyncAlt,
} from 'react-icons/fa'

const iconMap = {
  home: FaHome, bullhorn: FaBullhorn, building: FaBuilding, network: FaNetworkWired,
  file: FaFileSignature, hardhat: FaHardHat, award: FaAward, users: FaUsers,
  chat: FaCommentDots, map: FaMapMarkedAlt, handshake: FaHandshake, headset: FaHeadset,
  shield: FaShieldAlt, eye: FaEye, check: FaCheckCircle, chart: FaChartLine, road: FaRoad, redevelop: FaSyncAlt,
}

export default function Icon({ name, ...props }) {
  const Cmp = iconMap[name] || FaBuilding
  return <Cmp aria-hidden="true" {...props} />
}
