import React, { useState, useMemo } from "react";
import type { EdgeData2 } from "../package/utils";
import { convEdgePath } from "../utils/utils/gui";
import { edgeColors } from "../utils/utils/classUtils";

const portIndexOf = (end: EdgeData2) => (end.kind === "node" ? end.index : undefined);

interface EdgeProps {
  sourceData: EdgeData2;
  targetData: EdgeData2;
  isConnectable?: boolean;
  index?: number;
  openEdgeMenu?: (event: React.MouseEvent, edgeIndex: number) => void;
}

const Edge: React.FC<EdgeProps> = ({ sourceData, targetData, isConnectable = true, index, openEdgeMenu }) => {
  const [isHover, setIsHover] = useState(false);

  const edgePath = useMemo(() => {
    return convEdgePath(portIndexOf(sourceData), sourceData.data.position, portIndexOf(targetData), targetData.data.position);
  }, [sourceData, targetData]);

  return (
    <path
      d={edgePath}
      className="pointer-events-auto"
      stroke={isConnectable ? (isHover ? edgeColors.hover : edgeColors.edge) : edgeColors.notConnectable}
      fill="none"
      strokeWidth={isHover ? 4 : 2}
      onDoubleClick={(e) => openEdgeMenu && openEdgeMenu(e, index ?? 0)}
      onMouseOver={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    />
  );
};

export default Edge;
