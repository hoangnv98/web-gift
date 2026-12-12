import { permanentRedirect } from "next/navigation";

/** Website không dùng giỏ hàng nữa (khách liên hệ Zalo / gửi yêu cầu báo giá). Link cũ chuyển về catalogue. */
export default function CartPage() {
  permanentRedirect("/catalogue");
}
