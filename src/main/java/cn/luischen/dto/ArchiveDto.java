package cn.luischen.dto;

import cn.luischen.model.ContentDomain;
import lombok.Data;

import java.util.List;

/**
 * 文章归档类
 * 
 */
@Data
public class ArchiveDto {

    private String date;
    private String count;
    private List<ContentDomain> articles;

}