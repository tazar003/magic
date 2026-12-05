import { Flex, IconButton, SmartLink, Text } from "@once-ui-system/core";
import { company } from "@/resources";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Flex
      as="footer"
      fillWidth
      padding="8"
      horizontal="center"
      mobileDirection="column"
    >
      <Flex
        className={styles.mobile}
        maxWidth="m"
        paddingY="8"
        paddingX="16"
        gap="16"
        horizontal="space-between"
        vertical="center"
      >
        <Flex direction="column" gap="4">
          <Text variant="body-default-s" onBackground="neutral-strong">
            <Text onBackground="neutral-weak">© {currentYear} /</Text>
            <Text paddingX="4">{company.name}</Text>
            <Text onBackground="neutral-weak">
              {/* Usage of this template requires attribution. Please don't remove the link to Once UI. */}
              / Built with{" "}
              <SmartLink href="https://once-ui.com/products/magic-portfolio">Once UI</SmartLink>
            </Text>
          </Text>
          <Text variant="body-default-xs" onBackground="neutral-weak">
            {company.disclaimer}
          </Text>
        </Flex>
        <Flex gap="16">
          {company.linkedin && (
            <IconButton href={company.linkedin} icon="linkedin" tooltip="LinkedIn" size="s" variant="ghost" />
          )}
          <IconButton
            href={company.email ? `mailto:${company.email}` : "/contact"}
            icon="email"
            tooltip="Email"
            size="s"
            variant="ghost"
          />
        </Flex>
      </Flex>
      <Flex height="80" show="s"></Flex>
    </Flex>
  );
};
