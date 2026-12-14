import useBaseUrl from '@docusaurus/useBaseUrl';

export default function PlatformLinks() {
  const k3 = useBaseUrl('/hardware/spacemit-k3.html?view=interactive');
  const jetson = useBaseUrl('/hardware/nvidia-jetson.html?view=interactive');
  return <p><a href={k3}>SpacemiT K3 CoM260</a> · <a href={jetson}>NVIDIA Jetson</a></p>;
}
